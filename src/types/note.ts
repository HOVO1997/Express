import { z } from "zod";

export const noteInputSchema = z.object({
    title: z.string().trim().min(1, "Title is required").max(100),
    content: z.string().max(5000).nullable(),
    userId: z.uuid("Invalid user id"),
});

export const noteUpdateSchema = noteInputSchema.omit({ userId: true }).strict();


export type NoteInput = z.infer<typeof noteInputSchema>;
export type NoteUpdate = z.infer<typeof noteUpdateSchema>;