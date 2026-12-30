import * as userService from "../services/user.service.js";
import { AppError } from "../middleware/error.middleware.js";
import { notes } from "../services/user.service.js";
export const getUser = async (req, res) => {
    const note = await userService.findById(req.params.id);
    if (!note)
        throw new AppError(404, "Note not found");
    res.json(note);
};
export const createUser = async (req, res) => {
    res.status(201).json(await userService.create(req.body));
};
export const updateUser = async (req, res) => {
    const note = await userService.update(req.params.id, req.body);
    if (!note)
        throw new AppError(404, "Note not found");
    res.json(note);
};
export const deleteUser = async (req, res) => {
    if (!(await userService.remove(req.params.id))) {
        throw new AppError(404, "Note not found");
    }
    res.sendStatus(204);
};
export const getUserNotes = async (req, res) => {
    const page = Number(req.query.page ?? 0);
    const pageSize = Number(req.query.pageSize ?? 10);
    res.json(await userService.notes(req.params.id, page, pageSize));
};
//# sourceMappingURL=user.controller.js.map