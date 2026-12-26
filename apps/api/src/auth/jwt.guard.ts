import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class JwtGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) {}

  canActivate(context: ExecutionContext) {
    const req = context.switchToHttp().getRequest();
    const header = req.headers.authorization as string | undefined;
    const token = header?.startsWith("Bearer ") ? header.slice(7) : undefined;
    if (!token) throw new UnauthorizedException();
    try {
      req.user = this.jwt.verify(token, {
        secret: process.env.JWT_ACCESS_SECRET || "dev-access-secret-change-me",
      });
      return true;
    } catch {
      throw new UnauthorizedException();
    }
  }
}
