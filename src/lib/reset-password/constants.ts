/**
 * Reset password constants
 */

import type { Metadata } from "next";
import {
  COMMON_METADATA,
  COMMON_ROUTES,
  COMMON_TOAST_MESSAGES,
} from "@/lib/auth/constants";

export const RESET_PASSWORD_METADATA: Metadata = {
  title: "Reset Password | Skyll Client Portal",
  description:
    "Reset your password to regain access to your Skyll client portal.",
  ...COMMON_METADATA,
};

export const UI_TEXT = {
  heading: "Reset Password",
  subheading:
    "Enter your email address and we'll send you a link to reset your password",
  emailLabel: "Email",
  emailPlaceholder: "Enter your email",
  submitButton: "Send Reset Link",
  submittingButton: "Sending...",
  backToLogin: "Back to Login",
  successHeading: "Check Your Email",
  successSubheading: "We've sent a password reset link to:",
  expiryNotice: "The link will expire in",
  expiryDuration: "1 hour",
  spamNotice: "If you don't see the email, check your spam folder.",
  differentEmailButton: "Send to Different Email",
} as const;

export const BRANDING = {
  heading: "Forgot your password?",
  description:
    "No worries! It happens to the best of us. Enter your email address and we'll send you instructions to reset your password securely.",
} as const;

export const TOAST_MESSAGES = {
  success: "Password reset email sent!",
  ...COMMON_TOAST_MESSAGES,
} as const;

export const ROUTES = {
  login: COMMON_ROUTES.login,
  confirmReset: "/auth/reset-password/confirm",
} as const;
