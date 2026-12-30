import * as notesService from "../services/notes.service.js";
import { AppError } from "../middleware/error.middleware.js";
export const getNotes = async (req, res) => {
    res.json(await notesService.findAll());
};
export const getNote = async (req, res) => {
    const note = await notesService.findById(req.params.id);
    if (!note)
        throw new AppError(404, "Note not found");
    res.json(note);
};
export const createNote = async (req, res) => {
    res.status(201).json(await notesService.create(req.body));
};
export const updateNote = async (req, res) => {
    const note = await notesService.update(req.params.id, req.body);
    if (!note)
        throw new AppError(404, "Note not found");
    res.json(note);
};
export const deleteNote = async (req, res) => {
    if (!(await notesService.remove(req.params.id))) {
        throw new AppError(404, "Note not found");
    }
    res.sendStatus(204);
};
//# sourceMappingURL=notes.controller.js.map