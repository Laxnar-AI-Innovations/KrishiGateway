import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  Res,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { Response } from "express";
import PDFDocument from "pdfkit";
import {
  addressSchema,
  bankSchema,
  cartQuantitySchema,
  enquirySchema,
  productSchema,
  sellerOnboardingSchema,
} from "@krishi/shared";
import { JwtGuard } from "./auth/jwt.guard";
import { Roles, RolesGuard } from "./auth/roles";
import { ok } from "./common";
import { SellerService } from "./seller.service";
import { MarketplaceService } from "./marketplace.service";
import { AdminService } from "./admin.service";
import { PrismaService } from "./prisma.service";
import { createReadStream, existsSync } from "fs";
import { join } from "path";

type Authed = { user: { sub: string; roles: string[] } };

@Controller()
export class AppController {
  constructor(
    private readonly seller: SellerService,
    private readonly market: MarketplaceService,
    private readonly admin: AdminService,
    private readonly prisma: PrismaService,
  ) {}

  @Get("health")
  health() {
    return ok({ status: "ok" });
  }

  @Get("catalog/categories")
  async categories() {
    return ok(await this.market.categories());
  }

  @Get("catalog/products")
  async catalog(@Query("q") q?: string, @Query("categoryId") categoryId?: string) {
    return ok(await this.market.catalog({ q, categoryId }));
  }

  @Get("catalog/products/:id")
  async product(@Param("id") id: string) {
    return ok(await this.market.product(id));
  }

  @Get("files/:id")
  async file(@Param("id") id: string, @Res() res: Response) {
    const doc = await this.prisma.document.findUnique({ where: { id } });
    if (!doc || doc.visibility !== "public") {
      res.status(404).json({ error: { code: "NOT_FOUND", message: "File not found" } });
      return;
    }
    const path = join(process.env.UPLOAD_DIR || "./uploads", doc.bucketKey);
    if (!existsSync(path)) {
      res.status(404).end();
      return;
    }
    res.setHeader("Content-Type", doc.mimeType);
    createReadStream(path).pipe(res);
  }

  @Get("seller/me")
  @UseGuards(JwtGuard, RolesGuard)
  @Roles("manufacturer", "distributor", "retailer")
  async sellerMe(@Req() req: Authed) {
    return ok(await this.seller.business(req.user.sub));
  }

  @Patch("seller/onboarding")
  @UseGuards(JwtGuard, RolesGuard)
  @Roles("manufacturer", "distributor", "retailer")
  async onboarding(@Req() req: Authed, @Body() body: unknown) {
    return ok(await this.seller.updateOnboarding(req.user.sub, sellerOnboardingSchema.parse(body)));
  }

  @Post("seller/documents")
  @UseGuards(JwtGuard, RolesGuard)
  @Roles("manufacturer", "distributor", "retailer")
  @UseInterceptors(FileInterceptor("file"))
  async sellerDoc(@Req() req: Authed, @UploadedFile() file: Express.Multer.File, @Body() body: { docType?: string }) {
    return ok(await this.seller.addDocument(req.user.sub, file, body.docType || "kyc"));
  }

  @Post("seller/bank")
  @UseGuards(JwtGuard, RolesGuard)
  @Roles("manufacturer", "distributor", "retailer")
  async bank(@Req() req: Authed, @Body() body: unknown) {
    return ok(await this.seller.saveBank(req.user.sub, bankSchema.parse(body)));
  }

  @Post("seller/submit")
  @UseGuards(JwtGuard, RolesGuard)
  @Roles("manufacturer", "distributor", "retailer")
  async submit(@Req() req: Authed) {
    return ok(await this.seller.submit(req.user.sub));
  }

  @Get("seller/products")
  @UseGuards(JwtGuard, RolesGuard)
  @Roles("manufacturer", "distributor", "retailer")
  async sellerProducts(@Req() req: Authed) {
    return ok(await this.seller.listProducts(req.user.sub));
  }

  @Post("seller/products")
  @UseGuards(JwtGuard, RolesGuard)
  @Roles("manufacturer", "distributor", "retailer")
  async createProduct(@Req() req: Authed, @Body() body: unknown) {
    return ok(await this.seller.createProduct(req.user.sub, productSchema.parse(body)));
  }

  @Patch("seller/products/:id")
  @UseGuards(JwtGuard, RolesGuard)
  @Roles("manufacturer", "distributor", "retailer")
  async updateProduct(@Req() req: Authed, @Param("id") id: string, @Body() body: Record<string, unknown>) {
    return ok(await this.seller.updateProduct(req.user.sub, id, body as never));
  }

  @Post("seller/products/:id/images")
  @UseGuards(JwtGuard, RolesGuard)
  @Roles("manufacturer", "distributor", "retailer")
  @UseInterceptors(FileInterceptor("file"))
  async productImage(@Req() req: Authed, @Param("id") id: string, @UploadedFile() file: Express.Multer.File) {
    return ok(await this.seller.addProductImage(req.user.sub, id, file));
  }

  @Get("seller/orders")
  @UseGuards(JwtGuard, RolesGuard)
  @Roles("manufacturer", "distributor", "retailer")
  async sellerOrders(@Req() req: Authed) {
    return ok(await this.seller.orders(req.user.sub));
  }

  @Post("seller/orders/:id/dispatch")
  @UseGuards(JwtGuard, RolesGuard)
  @Roles("manufacturer", "distributor", "retailer")
  async dispatch(@Req() req: Authed, @Param("id") id: string, @Body() body: { courierName: string; trackingNumber: string }) {
    return ok(await this.seller.dispatch(req.user.sub, id, body.courierName, body.trackingNumber));
  }

  @Post("seller/orders/:id/replacement")
  @UseGuards(JwtGuard, RolesGuard)
  @Roles("manufacturer", "distributor", "retailer")
  async sellerReplacement(@Req() req: Authed, @Param("id") id: string, @Body() body: { status: "approved" | "rejected" | "replaced" }) {
    return ok(await this.seller.handleReplacement(req.user.sub, id, body.status));
  }

  @Get("seller/finance")
  @UseGuards(JwtGuard, RolesGuard)
  @Roles("manufacturer", "distributor", "retailer")
  async finance(@Req() req: Authed) {
    return ok(await this.seller.finance(req.user.sub));
  }

  @Get("buyer/cart")
  @UseGuards(JwtGuard)
  async cart(@Req() req: Authed) {
    return ok(await this.market.getCart(req.user.sub));
  }

  @Post("buyer/cart")
  @UseGuards(JwtGuard)
  async addCart(@Req() req: Authed, @Body() body: { productId: string; quantity: number }) {
    return ok(await this.market.addToCart(req.user.sub, body.productId, Number(body.quantity)));
  }

  @Patch("buyer/cart/:id")
  @UseGuards(JwtGuard)
  async updateCart(@Req() req: Authed, @Param("id") id: string, @Body() body: unknown) {
    const input = cartQuantitySchema.parse(body);
    return ok(await this.market.updateCartItem(req.user.sub, id, input.quantity));
  }

  @Delete("buyer/cart/:id")
  @UseGuards(JwtGuard)
  async removeCart(@Req() req: Authed, @Param("id") id: string) {
    return ok(await this.market.removeCartItem(req.user.sub, id));
  }

  @Post("buyer/checkout")
  @UseGuards(JwtGuard)
  async checkout(@Req() req: Authed, @Body() body: unknown) {
    const input = addressSchema.parse((body as { address: unknown }).address || body);
    return ok(await this.market.checkout(req.user.sub, input));
  }

  @Get("buyer/orders")
  @UseGuards(JwtGuard)
  async buyerOrders(@Req() req: Authed) {
    return ok(await this.market.orders(req.user.sub));
  }

  @Get("buyer/orders/:id")
  @UseGuards(JwtGuard)
  async buyerOrder(@Req() req: Authed, @Param("id") id: string) {
    return ok(await this.market.order(req.user.sub, id));
  }

  @Post("buyer/orders/:id/cancel")
  @UseGuards(JwtGuard)
  async cancel(@Req() req: Authed, @Param("id") id: string, @Body() body: { reason?: string }) {
    return ok(await this.market.cancel(req.user.sub, id, body.reason || "Buyer cancelled"));
  }

  @Post("buyer/orders/:id/replace")
  @UseGuards(JwtGuard)
  async replace(@Req() req: Authed, @Param("id") id: string, @Body() body: { reason?: string }) {
    return ok(await this.market.replace(req.user.sub, id, body.reason || "Replacement requested"));
  }

  @Post("buyer/enquiries")
  @UseGuards(JwtGuard)
  async enquire(@Req() req: Authed, @Body() body: unknown) {
    return ok(await this.market.enquire(req.user.sub, enquirySchema.parse(body)));
  }

  @Get("buyer/orders/:id/invoice")
  @UseGuards(JwtGuard)
  async invoice(@Req() req: Authed, @Param("id") id: string, @Res() res: Response) {
    const order = await this.market.order(req.user.sub, id);
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${order.invoice?.invoiceNumber || order.orderNumber}.pdf"`);
    const doc = new PDFDocument();
    doc.pipe(res);
    doc.fontSize(18).text("KrishiGateway Invoice");
    doc.moveDown();
    doc.fontSize(12).text(`Invoice: ${order.invoice?.invoiceNumber || "-"}`);
    doc.text(`Order: ${order.orderNumber}`);
    doc.text(`Seller: ${order.seller.legalName}`);
    doc.text(`Payment: ${order.paymentStatus} (${order.paymentMethod})`);
    doc.moveDown();
    for (const item of order.items) {
      doc.text(`${item.productNameSnapshot} x ${item.quantity} = ₹${(item.lineTotalPaise / 100).toFixed(2)}`);
    }
    doc.moveDown();
    doc.text(`Total: ₹${(order.subtotalPaise / 100).toFixed(2)}`);
    doc.text("Simple invoice. GST invoice type is pending.");
    doc.end();
  }

  @Get("admin/sellers")
  @UseGuards(JwtGuard, RolesGuard)
  @Roles("admin", "staff")
  async adminSellers() {
    return ok(await this.admin.sellers());
  }

  @Get("admin/sellers/:id")
  @UseGuards(JwtGuard, RolesGuard)
  @Roles("admin", "staff")
  async adminSeller(@Param("id") id: string) {
    return ok(await this.admin.seller(id));
  }

  @Get("admin/files/:id")
  @UseGuards(JwtGuard, RolesGuard)
  @Roles("admin", "staff")
  async adminFile(@Param("id") id: string, @Res() res: Response) {
    const doc = await this.admin.file(id);
    const path = join(process.env.UPLOAD_DIR || "./uploads", doc.bucketKey);
    if (!existsSync(path)) {
      res.status(404).json({ error: { code: "NOT_FOUND", message: "File not found" } });
      return;
    }
    res.setHeader("Content-Type", doc.mimeType);
    res.setHeader("Content-Disposition", `inline; filename="${doc.bucketKey}"`);
    createReadStream(path).pipe(res);
  }

  @Post("admin/sellers/:id/approve")
  @UseGuards(JwtGuard, RolesGuard)
  @Roles("admin", "staff")
  async approve(@Req() req: Authed, @Param("id") id: string) {
    return ok(await this.admin.decide(req.user.sub, id, "approved"));
  }

  @Post("admin/sellers/:id/reject")
  @UseGuards(JwtGuard, RolesGuard)
  @Roles("admin", "staff")
  async reject(@Req() req: Authed, @Param("id") id: string, @Body() body: { reason: string }) {
    return ok(await this.admin.decide(req.user.sub, id, "rejected", body.reason));
  }

  @Get("admin/categories")
  @UseGuards(JwtGuard, RolesGuard)
  @Roles("admin", "staff")
  async adminCategories() {
    return ok(await this.admin.categories());
  }

  @Post("admin/categories")
  @UseGuards(JwtGuard, RolesGuard)
  @Roles("admin", "staff")
  async createCategory(@Body() body: { name: string; slug: string }) {
    return ok(await this.admin.createCategory(body.name, body.slug));
  }

  @Get("admin/products")
  @UseGuards(JwtGuard, RolesGuard)
  @Roles("admin", "staff")
  async adminProducts() {
    return ok(await this.admin.products());
  }

  @Delete("admin/products/:id")
  @UseGuards(JwtGuard, RolesGuard)
  @Roles("admin", "staff")
  async deleteProduct(@Param("id") id: string) {
    return ok(await this.admin.deleteProduct(id));
  }

  @Get("admin/orders")
  @UseGuards(JwtGuard, RolesGuard)
  @Roles("admin", "staff")
  async adminOrders() {
    return ok(await this.admin.orders());
  }

  @Post("admin/commission")
  @UseGuards(JwtGuard, RolesGuard)
  @Roles("admin", "staff")
  async commission(@Body() body: { categoryId: string; percentageBps: number }) {
    return ok(await this.admin.setCommission(body.categoryId, Number(body.percentageBps)));
  }
}
