/**
 * Reset password confirmation constants
 */

import type { Metadata } from "next";
import {
  COMMON_METADATA,
  COMMON_ROUTES,
  COMMON_TOAST_MESSAGES,
} from "@/lib/auth/constants";

export const CONFIRM_RESET_METADATA: Metadata = {
  title: "Set New Password | Skyll Client Portal",
  description: "Set a new password for your Skyll client portal account.",
  ...COMMON_METADATA,
};

export const UI_TEXT = {
  heading: "Set New Password",
  subheading: "Choose a strong password for your account",
  passwordLabel: "New Password",
  confirmPasswordLabel: "Confirm New Password",
  passwordPlaceholder: "••••••••",
  passwordHelper: "At least 8 characters",
  securityTip: "Security tip:",
  securityTipText:
    "Use a combination of letters, numbers, and special characters for a stronger password.",
  submitButton: "Reset Password",
  submittingButton: "Resetting password...",
  backToLogin: "Back to Login",
  successHeading: "Password Reset Successful!",
  successMessage: "Your password has been changed successfully.",
  successRedirectMessage: "Redirecting to login page...",
  signInButton: "Sign In Now",
  tokenErrorMessage: "Invalid password reset link. Please request a new one.",
  requestNewLinkButton: "Request New Reset Link",
} as const;

export const BRANDING = {
  heading: "Create a secure password",
  description:
    "Choose a strong, unique password to protect your account. We recommend using a password manager to generate and store complex passwords securely.",
} as const;

export const TOAST_MESSAGES = {
  success: "Password reset successfully!",
  invalidToken: "Invalid reset token",
  ...COMMON_TOAST_MESSAGES,
} as const;

export const ROUTES = {
  login: COMMON_ROUTES.login,
  resetPassword: "/auth/reset-password",
} as const;
