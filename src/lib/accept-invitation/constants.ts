/**
 * Accept invitation constants
 */

import type { Metadata } from "next";
import { COMMON_METADATA, COMMON_ROUTES } from "@/lib/auth/constants";

export const ACCEPT_INVITATION_METADATA: Metadata = {
  title: "Accept Invitation | Skyll Client Portal",
  description: "Accept your invitation to join the Skyll client portal.",
  ...COMMON_METADATA,
};

export const UI_TEXT = {
  heading: "Accept Invitation",
  validatingMessage: "Validating invitation...",
  successTitle: "Valid Invitation",
  successMessage:
    "You've been invited to join Skyll Platform. Here are the details:",
  emailLabel: "Email Address",
  roleLabel: "Role",
  clientLabel: "Client Assignment",
  clientAssigned: "Assigned to client",
  expiryNote: "Note:",
  expiryMessage: "This invitation expires on",
  acceptButton: "Accept Invitation & Create Account",
  alreadyHaveAccount: "Already have an account?",
  signInLink: "Sign in",
  errorTitle: "Invalid Invitation",
  errorReasons: "This invitation may have:",
  errorReasonUsed: "Already been used",
  errorReasonExpired: "Expired (invitations are valid for 7 days)",
  errorReasonCancelled: "Been cancelled by the administrator",
  errorReasonInvalid: "An invalid token",
  errorInstruction:
    "If you believe this is an error, please contact your administrator to request a new invitation.",
  backToLogin: "Back to Login",
} as const;

export const ROUTES = {
  signup: "/auth/signup",
  login: COMMON_ROUTES.login,
} as const;

export const ROLE_LABELS = {
  admin: "Administrator",
  editor: "Editor",
  client: "Client",
} as const;
