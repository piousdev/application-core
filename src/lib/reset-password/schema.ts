/**
 * Reset password schema
 */

import { z } from "zod";

export const resetPasswordSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;
