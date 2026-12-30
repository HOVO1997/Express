import { validateBody } from "../middleware/validate.middleware.js";
import { Router } from "express";
import { userInputSchema, userUpdateSchema } from "../types/user.js";
import { createUser, deleteUser, getUser, getUserNotes, updateUser } from "../controllers/user.controller.js";
export const usersRouter = Router();
usersRouter.get("/:id", getUser);
usersRouter.post("/", validateBody(userInputSchema), createUser);
usersRouter.put("/:id", validateBody(userUpdateSchema), updateUser);
usersRouter.delete("/:id", deleteUser);
usersRouter.get("/:id/notes", getUserNotes);
//# sourceMappingURL=user.routes.js.map