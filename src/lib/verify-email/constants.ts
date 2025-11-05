/**
 * Verify email constants
 */

import type { Metadata } from "next";
import {
  COMMON_METADATA,
  COMMON_ROUTES,
  COMMON_TOAST_MESSAGES,
} from "@/lib/auth/constants";

export const VERIFY_EMAIL_METADATA: Metadata = {
  title: "Verify Email | Skyll Client Portal",
  description: "Verify your email address to access your Skyll client portal.",
  ...COMMON_METADATA,
};

export const UI_TEXT = {
  heading: "Verify Your Email",
  verifyingMessage: "Verifying your email...",
  loadingMessage: "Loading...",
  successTitle: "Email Verified!",
  successMessage: "Your email has been successfully verified.",
  successRedirectMessage: "Redirecting to dashboard...",
  dashboardButton: "Go to Dashboard",
  errorTitle: "Verification Failed",
  errorMessage:
    "The verification link is invalid or has expired. Verification links are valid for 24 hours.",
  resendPrompt: "We can send you a new verification link to",
  resendButton: "Resend Verification Email",
  sendingButton: "Sending...",
  pendingMessage: "We've sent a verification email to:",
  pendingInstructions:
    "Click the verification link in the email to activate your account. The link will expire in 24 hours.",
  didntReceivePrompt: "Didn't receive the email?",
  didntReceiveMessage: "Check your spam folder or click below to resend.",
  backToLogin: "Back to Login",
} as const;

export const TOAST_MESSAGES = {
  alreadyVerified: "Email already verified!",
  verifySuccess: "Email verified successfully!",
  verifyError: "Failed to verify email. The link may have expired.",
  resendSuccess: "Verification email sent! Please check your inbox.",
  resendError: "Failed to send verification email. Please try again.",
  signInPrompt: "Please sign in to resend verification email",
  ...COMMON_TOAST_MESSAGES,
} as const;

export const ROUTES = {
  dashboard: COMMON_ROUTES.dashboard,
  login: COMMON_ROUTES.login,
} as const;
