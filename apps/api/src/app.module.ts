import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { AppController } from "./app.controller";
import { AuthController } from "./auth/auth.controller";
import { AuthService } from "./auth/auth.service";
import { JwtGuard } from "./auth/jwt.guard";
import { RolesGuard } from "./auth/roles";
import { PrismaService } from "./prisma.service";
import { FilesService } from "./files.service";
import { SellerService } from "./seller.service";
import { MarketplaceService } from "./marketplace.service";
import { AdminService } from "./admin.service";

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_ACCESS_SECRET || "dev-access-secret-change-me",
    }),
  ],
  controllers: [AuthController, AppController],
  providers: [
    PrismaService,
    AuthService,
    JwtGuard,
    RolesGuard,
    FilesService,
    SellerService,
    MarketplaceService,
    AdminService,
  ],
})
export class AppModule {}
