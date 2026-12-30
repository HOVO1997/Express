import { z } from "zod";
export const userInputSchema = z.object({
    name: z.string().trim().min(1, "Name is required").max(100),
    email: z.email("Email is invalid"),
});
export const userUpdateSchema = userInputSchema.omit({ email: true }).strict();
//# sourceMappingURL=user.js.map