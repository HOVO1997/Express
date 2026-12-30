import type { Request, Response } from "express";
import * as notesService from "../services/notes.service.js";
import { AppError } from "../middleware/error.middleware.js";

type IdParams = { id: string };

export const getNotes = async (req: Request, res: Response) => {
    res.json(await notesService.findAll());
};

export const getNote = async (req: Request<IdParams>, res: Response) => {
    const note = await notesService.findById(req.params.id);
    if (!note) throw new AppError(404, "Note not found");
    res.json(note);
};

export const createNote = async (req: Request, res: Response) => {
    res.status(201).json(await notesService.create(req.body));
};

export const updateNote = async (req: Request<IdParams>, res: Response) => {
    const note = await notesService.update(req.params.id, req.body);
    if (!note) throw new AppError(404, "Note not found");
    res.json(note);
};

export const deleteNote = async (req: Request<IdParams>, res: Response) => {
    if (!(await notesService.remove(req.params.id))) {
        throw new AppError(404, "Note not found");
    }
    res.sendStatus(204);
};