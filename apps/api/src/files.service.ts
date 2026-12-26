import { Injectable } from "@nestjs/common";
import { mkdirSync, writeFileSync } from "fs";
import { join } from "path";
import { randomUUID } from "crypto";
import { PrismaService } from "./prisma.service";

@Injectable()
export class FilesService {
  constructor(private readonly prisma: PrismaService) {}

  async save(ownerUserId: string, file: Express.Multer.File, visibility = "private") {
    const dir = process.env.UPLOAD_DIR || "./uploads";
    mkdirSync(dir, { recursive: true });
    const key = `${randomUUID()}-${file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
    writeFileSync(join(dir, key), file.buffer);
    return this.prisma.document.create({
      data: {
        ownerUserId,
        bucketKey: key,
        mimeType: file.mimetype,
        byteSize: file.size,
        visibility,
      },
    });
  }
}
