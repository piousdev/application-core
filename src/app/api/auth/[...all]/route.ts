import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";

/**
 * Better Auth API route handler for Next.js App Router
 *
 * Handles all authentication endpoints:
 * - POST /api/auth/sign-up/email
 * - POST /api/auth/sign-in/email
 * - POST /api/auth/sign-out
 * - POST /api/auth/reset-password
 * - POST /api/auth/verify-email
 * - GET  /api/auth/session
 * - And more...
 *
 * See: https://www.better-auth.com/docs/integrations/next
 */
export const { GET, POST } = toNextJsHandler(auth.handler);
