import {prisma} from "../lib/prisma.js";
import type {UserInput, UserUpdate} from "../types/user.js";
import {AppError} from "../middleware/error.middleware.js";
import {Prisma} from "../generated/prisma/client.js";

export const create = async (input: UserInput) => {
    try {
        return await prisma.user.create({data: input});
    } catch (err) {
        if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
            throw new AppError(409, "User with this email already exists");
        }
        throw err;
    }
};

export const findById = (id: string) =>
    prisma.user.findUnique({where: {id}});

export const update = async (id: string, input: UserUpdate) => {
    const [note] = await prisma.user.updateManyAndReturn({
        where: {id},
        data: {name: input.name},
    });
    return note;
};

export const remove = async (id: string) => {
    const {count} = await prisma.user.deleteMany({where: {id}});
    return count > 0;
};

export const notes = (id: string, page: number, pageSize: number) =>
    prisma.note.findMany(
        {
            where: {userId: id},
            skip: page * pageSize,
            take: pageSize,
            orderBy: {createdAt: "desc"},
        }
    );