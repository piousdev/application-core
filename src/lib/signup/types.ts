/**
 * Signup types
 * TypeScript type definitions for signup
 */

/**
 * Invitation data returned from validation
 */
export interface InvitationData {
  email: string;
  clientId: string;
  role: string;
}
