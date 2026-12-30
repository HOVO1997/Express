import type {NoteInput, NoteUpdate} from "../types/note.js";
import {prisma} from "../lib/prisma.js";
import {Prisma} from "../generated/prisma/client.js";
import {AppError} from "../middleware/error.middleware.js";

export const findAll = () =>
    prisma.note.findMany({ orderBy: { createdAt: "desc" } });

export const findById = (id: string) =>
    prisma.note.findUnique({ where: { id } });

export const create = async (input: NoteInput) => {
    try {
        return await prisma.note.create({data: input});
    } catch (err) {
        if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2003") {
            throw new AppError(400, "User not found");
        }
        throw err;
    }
}

export const update = async (id: string, input: NoteUpdate) => {
    const [note] = await prisma.note.updateManyAndReturn({
        where: { id },
        data: { title: input.title, content: input.content ?? null },
    });
    return note;
};

export const remove = async (id: string) => {
    const { count } = await prisma.note.deleteMany({ where: { id } });
    return count > 0;
};