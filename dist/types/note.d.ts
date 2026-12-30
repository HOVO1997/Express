import { z } from "zod";
export declare const noteInputSchema: z.ZodObject<{
    title: z.ZodString;
    content: z.ZodNullable<z.ZodString>;
    userId: z.ZodUUID;
}, z.core.$strip>;
export declare const noteUpdateSchema: z.ZodObject<{
    title: z.ZodString;
    content: z.ZodNullable<z.ZodString>;
}, z.core.$strict>;
export type NoteInput = z.infer<typeof noteInputSchema>;
export type NoteUpdate = z.infer<typeof noteUpdateSchema>;
//# sourceMappingURL=note.d.ts.map