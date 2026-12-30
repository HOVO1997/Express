export class AppError extends Error {
    status;
    constructor(status, message) {
        super(message);
        this.status = status;
    }
}
export const notFound = (req, res, next) => {
    next(new AppError(404, `Route ${req.method} ${req.originalUrl} not found`));
};
export const errorHandler = (err, req, res, next) => {
    const status = err.status ?? 500;
    if (status >= 500)
        console.error(err);
    res.status(status).json({
        message: status >= 500 ? "Internal server error" : err.message,
    });
};
//# sourceMappingURL=error.middleware.js.map