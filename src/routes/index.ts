import { Router } from "express";
import { notesRouter } from "./notes.routes.js";
import {usersRouter} from "./user.routes.js";

export const apiRouter: Router = Router();

apiRouter.use("/notes", notesRouter);
apiRouter.use("/users", usersRouter);