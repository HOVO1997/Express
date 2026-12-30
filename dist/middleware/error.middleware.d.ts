import type { ErrorRequestHandler, RequestHandler } from "express";
export declare class AppError extends Error {
    status: number;
    constructor(status: number, message: string);
}
export declare const notFound: RequestHandler;
export declare const errorHandler: ErrorRequestHandler;
//# sourceMappingURL=error.middleware.d.ts.map