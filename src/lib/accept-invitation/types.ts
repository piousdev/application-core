/**
 * Accept invitation types
 */

export interface InvitationData {
  id: string;
  email: string;
  role: "admin" | "editor" | "client";
  clientId: string | null;
  expiresAt: string;
}
