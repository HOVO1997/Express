import express from "express";
import { errorHandler, notFound } from "./middleware/error.middleware.js";
import { apiRouter } from "./routes/index.js";
export const app = express();
app.use(express.json());
app.use("/", apiRouter);
app.use(notFound);
app.use(errorHandler);
//# sourceMappingURL=app.js.map