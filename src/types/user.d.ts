import { z } from "zod";
export declare const userInputSchema: z.ZodObject<{
    name: z.ZodString;
    email: z.ZodEmail;
}, z.core.$strip>;
export declare const userUpdateSchema: z.ZodObject<{
    name: z.ZodString;
}, z.core.$strict>;
export type UserInput = z.infer<typeof userInputSchema>;
export type UserUpdate = z.infer<typeof userUpdateSchema>;
//# sourceMappingURL=user.d.ts.map