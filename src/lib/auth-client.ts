import { createAuthClient } from "better-auth/react";
import type { Session, User } from "./auth";

/**
 * Better Auth client for React components
 *
 * Usage in components:
 * ```tsx
 * import { authClient } from "@/lib/auth-client";
 *
 * function MyComponent() {
 *   const { data: session, isPending } = authClient.useSession();
 *
 *   const signIn = async () => {
 *     await authClient.signIn.email({
 *       email: "user@example.com",
 *       password: "password123"
 *     });
 *   };
 *
 *   return <div>{session?.user.name}</div>;
 * }
 * ```
 */
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
});

/**
 * Type-safe session and user types
 */
export type { Session, User };
