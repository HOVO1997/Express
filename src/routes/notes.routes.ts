import {Router} from "express";
import {createNote, deleteNote, getNote, getNotes, updateNote} from "../controllers/notes.controller.js";
import {validateBody} from "../middleware/validate.middleware.js";
import {noteInputSchema, noteUpdateSchema} from "../types/note.js";
import {z} from "zod";
import {AppError} from "../middleware/error.middleware.js";

export const notesRouter: Router = Router();

notesRouter.param("id", (req, res, next, id) => {
    if (!z.uuid().safeParse(id).success) {
        return next(new AppError(404, "Note not found"));
    }
    next();
});

notesRouter.get("/", getNotes);
notesRouter.get("/:id", getNote);
notesRouter.post("/", validateBody(noteInputSchema), createNote);
notesRouter.put("/:id", validateBody<{ id: string }>(noteUpdateSchema), updateNote);
notesRouter.delete("/:id", deleteNote);