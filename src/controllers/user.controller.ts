import type {Request, Response} from "express";
import * as userService from "../services/user.service.js";
import {AppError} from "../middleware/error.middleware.js";
import {notes} from "../services/user.service.js";

type IdParams = { id: string };

export const getUser = async (req: Request<IdParams>, res: Response) => {
    const note = await userService.findById(req.params.id);
    if (!note) throw new AppError(404, "Note not found");
    res.json(note);
};

export const createUser = async (req: Request, res: Response) => {
    res.status(201).json(await userService.create(req.body));
};

export const updateUser = async (req: Request<IdParams>, res: Response) => {
    const note = await userService.update(req.params.id, req.body);
    if (!note) throw new AppError(404, "Note not found");
    res.json(note);
};

export const deleteUser = async (req: Request<IdParams>, res: Response) => {
    if (!(await userService.remove(req.params.id))) {
        throw new AppError(404, "Note not found");
    }
    res.sendStatus(204);
};

export const getUserNotes = async (req: Request<IdParams>, res: Response) => {
    const page = Number(req.query.page ?? 0);
    const pageSize = Number(req.query.pageSize ?? 10);
    res.json(await userService.notes(req.params.id, page, pageSize));
};