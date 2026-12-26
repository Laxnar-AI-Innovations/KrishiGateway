import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { BuyerType, SellerType } from "@prisma/client";
import { randomBytes } from "crypto";
import { PrismaService } from "./prisma.service";

function canBuy(buyerType: BuyerType, sellerType: SellerType) {
  if (buyerType === "farmer" || buyerType === "micro_entrepreneur") return true;
  if (buyerType === "distributor") return sellerType === "manufacturer";
  if (buyerType === "retailer") return sellerType === "manufacturer" || sellerType === "distributor";
  return false;
}

function unitPrice(base: number, qty: number, tiers: { minQty: unknown; unitPricePaise: number }[]) {
  const sorted = [...tiers].sort((a, b) => Number(b.minQty) - Number(a.minQty));
  const match = sorted.find((t) => qty >= Number(t.minQty));
  return match ? match.unitPricePaise : base;
}

@Injectable()
export class MarketplaceService {
  constructor(private readonly prisma: PrismaService) {}

  categories() {
    return this.prisma.category.findMany({ where: { isActive: true }, orderBy: { name: "asc" } });
  }

  async catalog(query?: { q?: string; categoryId?: string }) {
    const products = await this.prisma.product.findMany({
      where: {
        status: "live",
        deletedAt: null,
        seller: { status: "approved" },
        inventory: { quantityAvailable: { gt: 0 } },
        categoryId: query?.categoryId,
        name: query?.q ? { contains: query.q, mode: "insensitive" } : undefined,
      },
      include: {
        inventory: true,
        priceTiers: true,
        images: { include: { document: true } },
        category: true,
        seller: { select: { id: true, legalName: true, tradeName: true, sellerType: true } },
      },
      orderBy: { createdAt: "desc" },
    });
    return products;
  }

  async product(id: string) {
    const product = await this.prisma.product.findFirst({
      where: {
        id,
        status: "live",
        seller: { status: "approved" },
        inventory: { quantityAvailable: { gt: 0 } },
      },
      include: {
        inventory: true,
        priceTiers: true,
        images: { include: { document: true } },
        category: true,
        seller: { select: { id: true, legalName: true, tradeName: true, sellerType: true } },
      },
    });
    if (!product) throw new NotFoundException();
    return product;
  }

  private async buyer(userId: string): Promise<any> {
    const buyer = await this.prisma.buyerProfile.findUnique({
      where: { userId },
      include: {
        cart: {
          include: {
            items: {
              include: {
                product: {
                  include: {
                    seller: true,
                    inventory: true,
                    priceTiers: true,
                    category: true,
                    images: { include: { document: true } },
                  },
                },
              },
            },
          },
        },
      },
    });
    if (!buyer) throw new ForbiddenException("Buyer account required");
    if (!buyer.cart) {
      await this.prisma.cart.create({ data: { buyerProfileId: buyer.id } });
      return this.buyer(userId);
    }
    return buyer;
  }

  async getCart(userId: string) {
    return this.buyer(userId);
  }

  async addToCart(userId: string, productId: string, quantity: number) {
    const buyer = await this.buyer(userId);
    const product = await this.product(productId);
    if (!canBuy(buyer.buyerType, product.seller.sellerType)) {
      throw new ForbiddenException("This buyer type cannot purchase from this seller type");
    }
    if (quantity < Number(product.moq)) {
      throw new BadRequestException(`Minimum order quantity is ${product.moq}`);
    }
    if (quantity > Number(product.inventory?.quantityAvailable || 0)) {
      throw new BadRequestException("Insufficient stock");
    }
    await this.prisma.cartItem.upsert({
      where: { cartId_productId: { cartId: buyer.cart!.id, productId } },
      update: { quantity },
      create: { cartId: buyer.cart!.id, productId, quantity },
    });
    return this.buyer(userId);
  }

  async updateCartItem(userId: string, itemId: string, quantity: number) {
    const buyer = await this.buyer(userId);
    const item = await this.prisma.cartItem.findFirst({
      where: { id: itemId, cartId: buyer.cart!.id },
      include: { product: { include: { inventory: true, seller: true } } },
    });
    if (!item) throw new NotFoundException("Cart item not found");
    if (item.product.status !== "live" || item.product.seller.status !== "approved") {
      throw new BadRequestException(`${item.product.name} is no longer available`);
    }
    if (!canBuy(buyer.buyerType, item.product.seller.sellerType)) {
      throw new ForbiddenException("This buyer type cannot purchase from this seller type");
    }
    if (quantity < Number(item.product.moq)) {
      throw new BadRequestException(`Minimum order quantity is ${item.product.moq}`);
    }
    if (quantity > Number(item.product.inventory?.quantityAvailable || 0)) {
      throw new BadRequestException("Insufficient stock");
    }
    await this.prisma.cartItem.update({
      where: { id: item.id },
      data: { quantity },
    });
    return this.buyer(userId);
  }

  async removeCartItem(userId: string, itemId: string) {
    const buyer = await this.buyer(userId);
    await this.prisma.cartItem.deleteMany({ where: { id: itemId, cartId: buyer.cart!.id } });
    return this.buyer(userId);
  }

  async checkout(
    userId: string,
    address: {
      fullName: string;
      phone: string;
      line1: string;
      villageOrCity: string;
      district: string;
      state: string;
      pincode: string;
      landmark?: string;
    },
  ) {
    if (process.env.PAYMENT_MODE !== "stub") {
      throw new BadRequestException("Live Razorpay is not configured. Local checkout uses the non-production payment stub.");
    }
    if (process.env.NODE_ENV === "production") {
      throw new ForbiddenException("Production must never simulate successful payments");
    }

    const buyer = await this.buyer(userId);
    const items = buyer.cart?.items || [];
    if (!items.length) throw new BadRequestException("Cart is empty");

    const savedAddress = await this.prisma.address.create({
      data: { userId, ...address },
    });

    const grouped = new Map<string, typeof items>();
    for (const item of items) {
      if (item.product.status !== "live" || item.product.seller.status !== "approved") {
        throw new BadRequestException(`${item.product.name} is no longer available`);
      }
      if (!canBuy(buyer.buyerType, item.product.seller.sellerType)) {
        throw new ForbiddenException("Cart contains a seller this buyer type cannot purchase from");
      }
      const list = grouped.get(item.product.sellerBusinessId) || [];
      list.push(item);
      grouped.set(item.product.sellerBusinessId, list);
    }

    const orders = [];
    for (const [sellerBusinessId, sellerItems] of grouped) {
      let subtotal = 0;
      const lines = sellerItems.map((item: any) => {
        const qty = Number(item.quantity);
        if (qty < Number(item.product.moq)) {
          throw new BadRequestException(`${item.product.name} is below MOQ`);
        }
        const available = Number(item.product.inventory?.quantityAvailable || 0);
        if (qty > available) throw new BadRequestException(`${item.product.name} is out of stock`);
        const price = unitPrice(item.product.basePricePaise, qty, item.product.priceTiers);
        const lineTotal = Math.round(price * qty);
        subtotal += lineTotal;
        return { item, qty, price, lineTotal };
      });

      const categoryId = sellerItems[0].product.categoryId;
      const rule = await this.prisma.commissionRule.findFirst({
        where: { categoryId, isActive: true },
        orderBy: { createdAt: "desc" },
      });
      const bps = rule?.percentageBps || 0;
      const commissionPaise = Math.round((subtotal * bps) / 10000);
      const sellerPayablePaise = subtotal - commissionPaise;
      const orderNumber = `KG${Date.now()}${randomBytes(2).toString("hex").toUpperCase()}`;

      const order = await this.prisma.$transaction(async (tx) => {
        const created = await tx.order.create({
          data: {
            orderNumber,
            buyerProfileId: buyer.id,
            sellerBusinessId,
            addressId: savedAddress.id,
            status: "paid",
            paymentStatus: "paid",
            paymentMethod: "prepaid_stub",
            subtotalPaise: subtotal,
            commissionPaise,
            sellerPayablePaise,
            paidAt: new Date(),
            items: {
              create: lines.map((line: any) => ({
                productId: line.item.productId,
                productNameSnapshot: line.item.product.name,
                quantity: line.qty,
                unitPricePaise: line.price,
                lineTotalPaise: line.lineTotal,
              })),
            },
            statusEvents: {
              create: [
                { fromStatus: "placed", toStatus: "paid", note: "Local non-production payment stub" },
              ],
            },
            invoice: {
              create: { invoiceNumber: `INV-${orderNumber}` },
            },
            commissionSnapshot: {
              create: {
                commissionRuleId: rule?.id,
                percentageBps: bps,
                commissionPaise,
                sellerPayablePaise,
              },
            },
          },
          include: { items: true, invoice: true, seller: true },
        });

        for (const line of lines) {
          await tx.inventoryLot.update({
            where: { productId: line.item.productId },
            data: { quantityAvailable: { decrement: line.qty } },
          });
        }

        const intent = await tx.paymentIntent.create({
          data: {
            orderId: created.id,
            amountPaise: subtotal,
            status: "paid",
            provider: "stub",
            idempotencyKey: `stub-${created.id}`,
          },
        });
        await tx.payment.create({
          data: {
            orderId: created.id,
            amountPaise: subtotal,
            status: "paid",
            provider: "stub",
            providerRef: intent.id,
            capturedAt: new Date(),
          },
        });
        await tx.ledgerEntry.createMany({
          data: [
            { entryType: "collection", direction: "in", amountPaise: subtotal, orderId: created.id },
            { entryType: "commission", direction: "in", amountPaise: commissionPaise, orderId: created.id },
            { entryType: "seller_payable", direction: "out", amountPaise: sellerPayablePaise, orderId: created.id },
          ],
        });
        return created;
      });
      orders.push(order);
    }

    await this.prisma.cartItem.deleteMany({ where: { cartId: buyer.cart!.id } });
    return {
      paymentMode: "stub",
      warning: "Local non-production payment stub. Not a live Razorpay charge.",
      orders,
    };
  }

  async orders(userId: string) {
    const buyer = await this.buyer(userId);
    return this.prisma.order.findMany({
      where: { buyerProfileId: buyer.id },
      include: { items: true, seller: true, invoice: true, cancellation: true, replacement: true, address: true },
      orderBy: { createdAt: "desc" },
    });
  }

  async order(userId: string, orderId: string) {
    const buyer = await this.buyer(userId);
    const order = await this.prisma.order.findFirst({
      where: { id: orderId, buyerProfileId: buyer.id },
      include: { items: true, seller: true, invoice: true, cancellation: true, replacement: true, address: true, payments: true },
    });
    if (!order) throw new NotFoundException();
    return order;
  }

  async cancel(userId: string, orderId: string, reason: string) {
    const order = await this.order(userId, orderId);
    if (order.status === "cancelled") throw new BadRequestException("Already cancelled");
    if (["dispatched", "delivered", "replaced"].includes(order.status)) {
      throw new BadRequestException("Order can no longer be cancelled");
    }
    const hours = Number(process.env.CANCEL_WINDOW_HOURS || 7);
    const elapsed = Date.now() - new Date(order.createdAt).getTime();
    if (elapsed > hours * 60 * 60 * 1000) {
      throw new BadRequestException(`Cancellation is allowed only within ${hours} hours`);
    }
    const fee = Number(process.env.REFUND_FEE_PAISE || 0);
    const refundPaise = Math.max(0, order.subtotalPaise - fee);

    await this.prisma.$transaction(async (tx) => {
      await tx.order.update({
        where: { id: order.id },
        data: { status: "cancelled", paymentStatus: refundPaise === order.subtotalPaise ? "refunded" : "partially_refunded" },
      });
      await tx.cancellationRequest.create({
        data: { orderId: order.id, requestedBy: userId, reason, refundPaise },
      });
      const payment = await tx.payment.findFirst({ where: { orderId: order.id } });
      if (payment) {
        await tx.refund.create({
          data: { paymentId: payment.id, amountPaise: refundPaise, status: "processed", reason },
        });
      }
      for (const item of order.items) {
        await tx.inventoryLot.update({
          where: { productId: item.productId },
          data: { quantityAvailable: { increment: Number(item.quantity) } },
        });
      }
      await tx.orderStatusEvent.create({
        data: { orderId: order.id, actorUserId: userId, fromStatus: order.status, toStatus: "cancelled", note: reason },
      });
    });
    return this.order(userId, orderId);
  }

  async replace(userId: string, orderId: string, reason: string) {
    const order = await this.order(userId, orderId);
    if (!["paid", "confirmed", "packed", "dispatched", "delivered"].includes(order.status)) {
      throw new BadRequestException("Replacement is not available for this order");
    }
    await this.prisma.replacementRequest.create({
      data: { orderId: order.id, requestedBy: userId, reason },
    });
    await this.prisma.order.update({
      where: { id: order.id },
      data: { status: "replacement_requested" },
    });
    return this.order(userId, orderId);
  }

  async enquire(userId: string, input: { sellerBusinessId: string; productId?: string; message: string }) {
    const buyer = await this.buyer(userId);
    return this.prisma.enquiry.create({
      data: {
        buyerProfileId: buyer.id,
        sellerBusinessId: input.sellerBusinessId,
        productId: input.productId,
        message: input.message,
      },
    });
  }
}
