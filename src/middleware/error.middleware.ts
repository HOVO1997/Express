import type { ErrorRequestHandler, RequestHandler } from "express";

export class AppError extends Error {
    constructor(public status: number, message: string) {
        super(message);
    }
}

export const notFound: RequestHandler = (req, res, next) => {
    next(new AppError(404, `Route ${req.method} ${req.originalUrl} not found`));
};

export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
    const status: number = err.status ?? 500;
    if (status >= 500) console.error(err);

    res.status(status).json({
        message: status >= 500 ? "Internal server error" : err.message,
    });
};