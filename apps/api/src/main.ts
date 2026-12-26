import { config } from "dotenv";
import { resolve } from "path";
config({ path: resolve(process.cwd(), ".env") });
config({ path: resolve(process.cwd(), "../../.env") });

import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import cookieParser from "cookie-parser";
import { mkdirSync } from "fs";
import { ZodFilter } from "./zod.filter";

async function bootstrap() {
  mkdirSync(process.env.UPLOAD_DIR || "./uploads", { recursive: true });
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix("api/v1");
  app.use(cookieParser());
  app.useGlobalFilters(new ZodFilter());
  app.enableCors({
    origin: ["http://localhost:3000"],
    credentials: true,
  });
  await app.listen(Number(process.env.API_PORT || 4000));
}

bootstrap();
