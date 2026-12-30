import type { NoteInput, NoteUpdate } from "../types/note.js";
import { Prisma } from "../generated/prisma/client.js";
export declare const findAll: () => Prisma.PrismaPromise<{
    id: string;
    title: string;
    content: string | null;
    userId: string;
    createdAt: Date;
}[]>;
export declare const findById: (id: string) => Prisma.Prisma__NoteClient<{
    id: string;
    title: string;
    content: string | null;
    userId: string;
    createdAt: Date;
} | null, null, import("@prisma/client/runtime/client").DefaultArgs, {
    omit: Prisma.GlobalOmitConfig | undefined;
}>;
export declare const create: (input: NoteInput) => Promise<{
    id: string;
    title: string;
    content: string | null;
    userId: string;
    createdAt: Date;
}>;
export declare const update: (id: string, input: NoteUpdate) => Promise<{
    id: string;
    title: string;
    content: string | null;
    userId: string;
    createdAt: Date;
} | undefined>;
export declare const remove: (id: string) => Promise<boolean>;
//# sourceMappingURL=notes.service.d.ts.map