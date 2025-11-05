/**
 * Reset password confirmation schema
 */

import { z } from "zod";

export const confirmResetSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(128, "Password must be less than 128 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

export type ConfirmResetFormValues = z.infer<typeof confirmResetSchema>;
