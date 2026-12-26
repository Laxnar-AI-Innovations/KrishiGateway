import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { BuyerType, Role, SellerType } from "@prisma/client";
import * as argon2 from "argon2";
import { createHash, randomInt } from "crypto";
import { PrismaService } from "../prisma.service";

const BUYER_ROLES: Role[] = ["farmer", "micro_entrepreneur", "distributor", "retailer"];
const SELLER_ROLES: Role[] = ["manufacturer", "distributor", "retailer"];

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  async requestOtp(phone: string, purpose: string) {
    const code = String(randomInt(100000, 999999));
    const codeHash = await argon2.hash(code);
    await this.prisma.otpChallenge.create({
      data: {
        phone,
        purpose,
        codeHash,
        expiresAt: new Date(Date.now() + 10 * 60 * 1000),
      },
    });
    const fallback = process.env.OTP_DEV_FALLBACK === "true";
    return {
      sent: true,
      expiresInSeconds: 600,
      ...(fallback ? { devOtp: code } : {}),
    };
  }

  private async consumeOtp(phone: string, purpose: string, otp: string) {
    const challenge = await this.prisma.otpChallenge.findFirst({
      where: { phone, purpose, consumedAt: null, expiresAt: { gt: new Date() } },
      orderBy: { createdAt: "desc" },
    });
    if (!challenge) throw new BadRequestException("OTP expired or missing");
    if (challenge.attemptCount >= 5) throw new BadRequestException("OTP locked");
    const valid = await argon2.verify(challenge.codeHash, otp);
    await this.prisma.otpChallenge.update({
      where: { id: challenge.id },
      data: {
        attemptCount: { increment: 1 },
        consumedAt: valid ? new Date() : undefined,
      },
    });
    if (!valid) throw new BadRequestException("Invalid OTP");
  }

  async register(input: {
    phone: string;
    otp: string;
    role: Role;
    accountKind: "buyer" | "seller";
    displayName: string;
    password?: string;
    email?: string;
  }) {
    if (input.role === "admin" || input.role === "staff") {
      throw new BadRequestException("Staff accounts are created by administration");
    }
    if (input.accountKind === "seller" && input.role === "farmer") {
      throw new BadRequestException("Farmers cannot register as sellers");
    }
    if (input.accountKind === "buyer" && !BUYER_ROLES.includes(input.role)) {
      throw new BadRequestException("Invalid buyer role");
    }
    if (input.accountKind === "seller" && !SELLER_ROLES.includes(input.role)) {
      throw new BadRequestException("Invalid seller role");
    }
    await this.consumeOtp(input.phone, "register", input.otp);
    const existing = await this.prisma.user.findUnique({ where: { phone: input.phone } });
    if (existing) throw new BadRequestException("Phone already registered");

    const passwordHash = input.password ? await argon2.hash(input.password) : null;
    const user = await this.prisma.user.create({
      data: {
        phone: input.phone,
        email: input.email,
        displayName: input.displayName,
        passwordHash,
        roles: { create: { role: input.role } },
      },
    });

    if (input.accountKind === "buyer") {
      const buyer = await this.prisma.buyerProfile.create({
        data: {
          userId: user.id,
          buyerType: input.role as BuyerType,
          displayName: input.displayName,
          cart: { create: {} },
        },
      });
      if (input.role === "farmer") {
        await this.prisma.farmerProfile.create({
          data: {
            userId: user.id,
            buyerProfileId: buyer.id,
            farmerCode: `FARM-${user.id.slice(0, 8).toUpperCase()}`,
          },
        });
      }
    } else {
      await this.prisma.sellerBusiness.create({
        data: {
          ownerUserId: user.id,
          sellerType: input.role as SellerType,
          legalName: input.displayName,
          status: "draft",
        },
      });
    }

    return this.issueTokens(user.id);
  }

  async login(phone: string, otp: string) {
    await this.consumeOtp(phone, "login", otp);
    const user = await this.prisma.user.findUnique({
      where: { phone },
      include: { roles: true },
    });
    if (!user || user.status !== "active") throw new UnauthorizedException();
    return this.issueTokens(user.id);
  }

  async staffLogin(phone: string, password: string, otp: string) {
    const user = await this.prisma.user.findUnique({
      where: { phone },
      include: { roles: true },
    });
    if (!user?.passwordHash) throw new UnauthorizedException();
    const staff = user.roles.some((r) => r.role === "admin" || r.role === "staff");
    if (!staff) throw new UnauthorizedException();
    const ok = await argon2.verify(user.passwordHash, password);
    if (!ok) throw new UnauthorizedException();
    await this.consumeOtp(phone, "login", otp);
    return this.issueTokens(user.id);
  }

  async me(userId: string) {
    return this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        roles: true,
        buyerProfile: true,
        sellerBusiness: true,
        farmerProfile: true,
      },
    });
  }

  private async issueTokens(userId: string) {
    const user = await this.prisma.user.findUniqueOrThrow({
      where: { id: userId },
      include: { roles: true, buyerProfile: true, sellerBusiness: true },
    });
    const payload = {
      sub: user.id,
      phone: user.phone,
      roles: user.roles.map((r) => r.role),
      accountKind: user.sellerBusiness ? "seller" : user.buyerProfile ? "buyer" : "staff",
    };
    const accessToken = await this.jwt.signAsync(payload, {
      secret: process.env.JWT_ACCESS_SECRET,
      expiresIn: "12h",
    });
    const refreshToken = await this.jwt.signAsync(
      { sub: user.id, typ: "refresh" },
      { secret: process.env.JWT_REFRESH_SECRET, expiresIn: "7d" },
    );
    await this.prisma.refreshSession.create({
      data: {
        userId,
        tokenHash: createHash("sha256").update(refreshToken).digest("hex"),
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
    });
    return { accessToken, refreshToken, user: payload };
  }
}
