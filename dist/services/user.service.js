import { prisma } from "../lib/prisma.js";
import { AppError } from "../middleware/error.middleware.js";
import { Prisma } from "../generated/prisma/client.js";
export const create = async (input) => {
    try {
        return await prisma.user.create({ data: input });
    }
    catch (err) {
        if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
            throw new AppError(409, "User with this email already exists");
        }
        throw err;
    }
};
export const findById = (id) => prisma.user.findUnique({ where: { id } });
export const update = async (id, input) => {
    const [note] = await prisma.user.updateManyAndReturn({
        where: { id },
        data: { name: input.name },
    });
    return note;
};
export const remove = async (id) => {
    const { count } = await prisma.user.deleteMany({ where: { id } });
    return count > 0;
};
export const notes = (id, page, pageSize) => prisma.note.findMany({
    where: { userId: id },
    skip: page * pageSize,
    take: pageSize,
    orderBy: { createdAt: "desc" },
});
//# sourceMappingURL=user.service.js.map