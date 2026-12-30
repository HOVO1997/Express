import express, {type Express} from "express";
import {errorHandler, notFound} from "./middleware/error.middleware.js";
import {apiRouter} from "./routes/index.js";

export const app: Express = express();
app.use(express.json());
app.use("/", apiRouter);
app.use(notFound);
app.use(errorHandler);