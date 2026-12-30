import { Router } from "express";
import { notesRouter } from "./notes.routes.js";
import { usersRouter } from "./user.routes.js";
export const apiRouter = Router();
apiRouter.use("/notes", notesRouter);
apiRouter.use("/users", usersRouter);
//# sourceMappingURL=index.js.map