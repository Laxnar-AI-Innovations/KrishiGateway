import { Body, Controller, Get, Post, Req, UseGuards } from "@nestjs/common";
import { otpRequestSchema, registerSchema } from "@krishi/shared";
import { AuthService } from "./auth.service";
import { JwtGuard } from "./jwt.guard";
import { ok } from "../common";

@Controller("auth")
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post("otp/request")
  async requestOtp(@Body() body: unknown) {
    const input = otpRequestSchema.parse(body);
    return ok(await this.auth.requestOtp(input.phone, input.purpose));
  }

  @Post("register")
  async register(@Body() body: unknown) {
    const input = registerSchema.parse(body);
    return ok(await this.auth.register(input));
  }

  @Post("login")
  async login(@Body() body: { phone: string; otp: string }) {
    return ok(await this.auth.login(body.phone, body.otp));
  }

  @Post("staff/login")
  async staffLogin(@Body() body: { phone: string; password: string; otp: string }) {
    return ok(await this.auth.staffLogin(body.phone, body.password, body.otp));
  }

  @Get("me")
  @UseGuards(JwtGuard)
  async me(@Req() req: { user: { sub: string } }) {
    return ok(await this.auth.me(req.user.sub));
  }
}
