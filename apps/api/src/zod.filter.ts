import { ArgumentsHost, Catch, ExceptionFilter } from "@nestjs/common";
import { ZodError } from "zod";

@Catch(ZodError)
export class ZodFilter implements ExceptionFilter {
  catch(exception: ZodError, host: ArgumentsHost) {
    const res = host.switchToHttp().getResponse();
    res.status(400).json({
      error: {
        code: "VALIDATION_ERROR",
        message: exception.issues.map((issue) => issue.message).join(", "),
      },
    });
  }
}
