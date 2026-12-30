import type { RequestHandler } from "express";
import type { ZodType } from "zod";
export declare const validateBody: <P = Record<string, string>>(schema: ZodType) => RequestHandler<P>;
//# sourceMappingURL=validate.middleware.d.ts.map