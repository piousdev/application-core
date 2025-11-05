/**
 * Login validation schema
 * Zod validation rules for login form
 */

import { z } from "zod";

/**
 * Login form schema
 */
export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
  rememberMe: z.boolean(),
});

/**
 * Type inference for form values
 */
export type LoginFormValues = z.infer<typeof loginSchema>;
