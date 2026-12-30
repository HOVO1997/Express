import type { UserInput, UserUpdate } from "../types/user.js";
import { Prisma } from "../generated/prisma/client.js";
export declare const create: (input: UserInput) => Promise<{
    id: string;
    name: string;
    email: string;
    createdAt: Date;
}>;
export declare const findById: (id: string) => Prisma.Prisma__UserClient<{
    id: string;
    name: string;
    email: string;
    createdAt: Date;
} | null, null, import("@prisma/client/runtime/client").DefaultArgs, {
    omit: Prisma.GlobalOmitConfig | undefined;
}>;
export declare const update: (id: string, input: UserUpdate) => Promise<{
    id: string;
    name: string;
    email: string;
    createdAt: Date;
} | undefined>;
export declare const remove: (id: string) => Promise<boolean>;
export declare const notes: (id: string, page: number, pageSize: number) => Prisma.PrismaPromise<{
    id: string;
    title: string;
    content: string | null;
    userId: string;
    createdAt: Date;
}[]>;
//# sourceMappingURL=user.service.d.ts.map