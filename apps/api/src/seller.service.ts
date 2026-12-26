import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { ProductStatus } from "@prisma/client";
import { requiredSellerDocumentIds, sellerDocumentTypes } from "@krishi/shared";
import { PrismaService } from "./prisma.service";
import { FilesService } from "./files.service";

@Injectable()
export class SellerService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly files: FilesService,
  ) {}

  async business(userId: string) {
    const seller = await this.prisma.sellerBusiness.findUnique({
      where: { ownerUserId: userId },
      include: {
        documents: { include: { document: true }, orderBy: { docType: "asc" } },
        bankAccounts: true,
        approvalEvents: { orderBy: { createdAt: "desc" } },
      },
    });
    if (!seller) throw new NotFoundException("Seller account required");
    return seller;
  }

  async updateOnboarding(
    userId: string,
    input: {
      sellerType: "manufacturer" | "distributor" | "retailer";
      legalName: string;
      tradeName?: string;
      gstin?: string;
      pan?: string;
      entityType?: string;
      contactPerson?: string;
      businessAddress?: string;
      city?: string;
      state?: string;
      pincode?: string;
      licenceNumber?: string;
    },
  ) {
    const seller = await this.business(userId);
    if (!["draft", "rejected"].includes(seller.status)) {
      throw new BadRequestException("Onboarding can be edited only in draft or rejected status");
    }
    return this.prisma.sellerBusiness.update({
      where: { id: seller.id },
      data: input,
    });
  }

  async addDocument(userId: string, file: Express.Multer.File, docType: string) {
    const seller = await this.business(userId);
    if (!["draft", "rejected"].includes(seller.status)) {
      throw new BadRequestException("Documents can be uploaded only in draft or rejected status");
    }
    if (!file) throw new BadRequestException("A document file is required");
    const allowed = sellerDocumentTypes.map((item) => item.id);
    if (!allowed.includes(docType as (typeof allowed)[number])) {
      throw new BadRequestException("Unknown document type");
    }
    const document = await this.files.save(userId, file, "private");
    await this.prisma.sellerDocument.deleteMany({
      where: { sellerBusinessId: seller.id, docType },
    });
    return this.prisma.sellerDocument.create({
      data: { sellerBusinessId: seller.id, documentId: document.id, docType },
      include: { document: true },
    });
  }

  async saveBank(userId: string, input: { accountHolder: string; accountNumber: string; ifsc: string }) {
    const seller = await this.business(userId);
    await this.prisma.sellerBankAccount.deleteMany({ where: { sellerBusinessId: seller.id } });
    return this.prisma.sellerBankAccount.create({
      data: {
        sellerBusinessId: seller.id,
        accountHolder: input.accountHolder,
        accountNumberEnc: input.accountNumber,
        ifsc: input.ifsc,
      },
    });
  }

  async submit(userId: string) {
    const seller = await this.business(userId);
    if (!["draft", "rejected"].includes(seller.status)) {
      throw new BadRequestException("Seller cannot submit in the current status");
    }
    if (!seller.gstin) throw new BadRequestException("GSTIN is required");
    if (!seller.pan) throw new BadRequestException("PAN is required");
    if (!seller.contactPerson) throw new BadRequestException("Authorised contact person is required");
    if (!seller.businessAddress || !seller.city || !seller.state || !seller.pincode) {
      throw new BadRequestException("Business address, city, state, and PIN code are required");
    }
    if (!seller.licenceNumber) throw new BadRequestException("Agri-input licence number is required");
    if (!seller.bankAccounts.length) throw new BadRequestException("Bank details are required");
    const uploaded = new Set(seller.documents.map((item) => item.docType));
    const missing = requiredSellerDocumentIds.filter((id) => !uploaded.has(id));
    if (missing.length) {
      const labels = sellerDocumentTypes.filter((item) => missing.includes(item.id)).map((item) => item.label);
      throw new BadRequestException(`Upload required documents: ${labels.join(", ")}`);
    }
    const updated = await this.prisma.sellerBusiness.update({
      where: { id: seller.id },
      data: { status: "submitted", rejectReason: null },
    });
    await this.prisma.sellerApprovalEvent.create({
      data: {
        sellerBusinessId: seller.id,
        actorUserId: userId,
        fromStatus: seller.status,
        toStatus: "submitted",
      },
    });
    return updated;
  }

  private async requireApproved(userId: string) {
    const seller = await this.business(userId);
    if (seller.status !== "approved") {
      throw new ForbiddenException("Unapproved sellers cannot list products");
    }
    return seller;
  }

  async listProducts(userId: string) {
    const seller = await this.business(userId);
    return this.prisma.product.findMany({
      where: { sellerBusinessId: seller.id, status: { not: "deleted" } },
      include: { inventory: true, priceTiers: true, images: { include: { document: true } }, category: true },
      orderBy: { createdAt: "desc" },
    });
  }

  async createProduct(
    userId: string,
    input: {
      categoryId: string;
      name: string;
      description?: string;
      unit: string;
      moq: number;
      basePricePaise: number;
      quantityAvailable: number;
      priceTiers?: { minQty: number; unitPricePaise: number }[];
    },
  ) {
    const seller = await this.requireApproved(userId);
    return this.prisma.product.create({
      data: {
        sellerBusinessId: seller.id,
        categoryId: input.categoryId,
        name: input.name,
        description: input.description,
        unit: input.unit,
        moq: input.moq,
        basePricePaise: input.basePricePaise,
        status: "live",
        inventory: { create: { quantityAvailable: input.quantityAvailable } },
        priceTiers: input.priceTiers?.length
          ? { create: input.priceTiers.map((t) => ({ minQty: t.minQty, unitPricePaise: t.unitPricePaise })) }
          : undefined,
      },
      include: { inventory: true, priceTiers: true },
    });
  }

  async updateProduct(
    userId: string,
    productId: string,
    input: Partial<{
      name: string;
      description: string;
      unit: string;
      moq: number;
      basePricePaise: number;
      quantityAvailable: number;
      status: ProductStatus;
    }>,
  ) {
    const seller = await this.requireApproved(userId);
    const product = await this.prisma.product.findFirst({
      where: { id: productId, sellerBusinessId: seller.id, status: { not: "deleted" } },
    });
    if (!product) throw new NotFoundException();
    if (input.quantityAvailable !== undefined) {
      await this.prisma.inventoryLot.update({
        where: { productId },
        data: { quantityAvailable: input.quantityAvailable },
      });
    }
    return this.prisma.product.update({
      where: { id: productId },
      data: {
        name: input.name,
        description: input.description,
        unit: input.unit,
        moq: input.moq,
        basePricePaise: input.basePricePaise,
        status: input.status,
      },
      include: { inventory: true, priceTiers: true },
    });
  }

  async addProductImage(userId: string, productId: string, file: Express.Multer.File) {
    const seller = await this.requireApproved(userId);
    const product = await this.prisma.product.findFirst({
      where: { id: productId, sellerBusinessId: seller.id },
    });
    if (!product) throw new NotFoundException();
    const document = await this.files.save(userId, file, "public");
    return this.prisma.productImage.create({
      data: { productId, documentId: document.id },
    });
  }

  async orders(userId: string) {
    const seller = await this.business(userId);
    return this.prisma.order.findMany({
      where: { sellerBusinessId: seller.id },
      include: { items: true, buyer: true, address: true, replacement: true, invoice: true },
      orderBy: { createdAt: "desc" },
    });
  }

  async dispatch(userId: string, orderId: string, courierName: string, trackingNumber: string) {
    const seller = await this.business(userId);
    const order = await this.prisma.order.findFirst({
      where: { id: orderId, sellerBusinessId: seller.id },
    });
    if (!order) throw new NotFoundException();
    if (!["paid", "confirmed", "packed"].includes(order.status)) {
      throw new BadRequestException("Order cannot be dispatched in the current status");
    }
    const updated = await this.prisma.order.update({
      where: { id: orderId },
      data: {
        status: "dispatched",
        courierName,
        trackingNumber,
        dispatchedAt: new Date(),
      },
    });
    await this.prisma.orderStatusEvent.create({
      data: {
        orderId,
        actorUserId: userId,
        fromStatus: order.status,
        toStatus: "dispatched",
        note: `${courierName} ${trackingNumber}`,
      },
    });
    return updated;
  }

  async handleReplacement(userId: string, orderId: string, status: "approved" | "rejected" | "replaced") {
    const seller = await this.business(userId);
    const order = await this.prisma.order.findFirst({
      where: { id: orderId, sellerBusinessId: seller.id },
      include: { replacement: true },
    });
    if (!order?.replacement) throw new NotFoundException();
    await this.prisma.replacementRequest.update({
      where: { id: order.replacement.id },
      data: { status },
    });
    if (status === "replaced") {
      await this.prisma.order.update({ where: { id: orderId }, data: { status: "replaced" } });
    }
    return this.prisma.order.findUnique({
      where: { id: orderId },
      include: { replacement: true },
    });
  }

  async finance(userId: string) {
    const seller = await this.business(userId);
    const orders = await this.prisma.order.findMany({
      where: { sellerBusinessId: seller.id, paymentStatus: { in: ["paid", "partially_refunded"] } },
    });
    const salesPaise = orders.reduce((sum, o) => sum + o.subtotalPaise, 0);
    const commissionPaise = orders.reduce((sum, o) => sum + o.commissionPaise, 0);
    const payablePaise = orders.reduce((sum, o) => sum + o.sellerPayablePaise, 0);
    const settlements = await this.prisma.sellerSettlement.findMany({
      where: { sellerBusinessId: seller.id },
      orderBy: { createdAt: "desc" },
    });
    return { salesPaise, commissionPaise, payablePaise, settlements, orders };
  }
}
