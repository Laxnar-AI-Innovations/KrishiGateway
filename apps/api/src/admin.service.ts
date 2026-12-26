import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "./prisma.service";

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  private sellerInclude() {
    return {
      owner: { select: { id: true, phone: true, displayName: true, email: true, status: true } },
      documents: { include: { document: true }, orderBy: { docType: "asc" as const } },
      bankAccounts: true,
      approvalEvents: { orderBy: { createdAt: "desc" as const } },
      products: {
        where: { status: { not: "deleted" as const } },
        include: { category: true, inventory: true },
        orderBy: { createdAt: "desc" as const },
      },
      orders: {
        include: { items: true, buyer: true, invoice: true },
        orderBy: { createdAt: "desc" as const },
        take: 20,
      },
    };
  }

  sellers() {
    return this.prisma.sellerBusiness.findMany({
      include: this.sellerInclude(),
      orderBy: { createdAt: "desc" },
    });
  }

  async seller(id: string) {
    const seller = await this.prisma.sellerBusiness.findUnique({
      where: { id },
      include: this.sellerInclude(),
    });
    if (!seller) throw new NotFoundException();
    return seller;
  }

  async file(id: string) {
    const document = await this.prisma.document.findUnique({ where: { id } });
    if (!document) throw new NotFoundException();
    return document;
  }

  async decide(actorUserId: string, sellerId: string, toStatus: "approved" | "rejected", reason?: string) {
    const seller = await this.prisma.sellerBusiness.findUnique({ where: { id: sellerId } });
    if (!seller) throw new NotFoundException();
    if (seller.status !== "submitted") throw new BadRequestException("Seller is not awaiting approval");
    if (toStatus === "rejected" && !reason) throw new BadRequestException("Rejection reason is required");
    const updated = await this.prisma.sellerBusiness.update({
      where: { id: sellerId },
      data: { status: toStatus, rejectReason: reason || null },
    });
    await this.prisma.sellerApprovalEvent.create({
      data: {
        sellerBusinessId: sellerId,
        actorUserId,
        fromStatus: seller.status,
        toStatus,
        reason,
      },
    });
    return updated;
  }

  categories() {
    return this.prisma.category.findMany({
      include: {
        commissionRules: true,
        _count: { select: { products: { where: { status: { not: "deleted" } } } } },
      },
      orderBy: { name: "asc" },
    });
  }

  createCategory(name: string, slug: string) {
    return this.prisma.category.create({ data: { name, slug } });
  }

  products() {
    return this.prisma.product.findMany({
      where: { status: { not: "deleted" } },
      include: { seller: true, category: true, inventory: true, images: { include: { document: true } } },
      orderBy: { createdAt: "desc" },
    });
  }

  async deleteProduct(productId: string) {
    const product = await this.prisma.product.findUnique({ where: { id: productId } });
    if (!product) throw new NotFoundException();
    return this.prisma.product.update({
      where: { id: productId },
      data: { status: "deleted", deletedAt: new Date() },
    });
  }

  orders() {
    return this.prisma.order.findMany({
      include: { buyer: true, seller: true, items: true, invoice: true, address: true },
      orderBy: { createdAt: "desc" },
    });
  }

  async setCommission(categoryId: string, percentageBps: number) {
    await this.prisma.commissionRule.updateMany({
      where: { categoryId, isActive: true },
      data: { isActive: false },
    });
    return this.prisma.commissionRule.create({
      data: { categoryId, percentageBps, isActive: true },
    });
  }
}
