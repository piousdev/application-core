/**
 * Login constants
 * Static text, metadata, and routes
 */

import type { Metadata } from "next";
import {
  COMMON_METADATA,
  COMMON_ROUTES,
  COMMON_TOAST_MESSAGES,
} from "@/lib/auth/constants";

/**
 * Login page metadata
 */
export const LOGIN_METADATA: Metadata = {
  title: "Sign In | Skyll Client Portal",
  description:
    "Access your Skyll client portal to track projects, submit requests, and communicate with your creative and development team.",
  ...COMMON_METADATA,
};

/**
 * UI text content
 */
export const UI_TEXT = {
  heading: "Sign In",
  subheading: "Welcome back! Please enter your credentials to continue",
  emailLabel: "Email Address",
  emailPlaceholder: "you@company.com",
  passwordLabel: "Password",
  passwordPlaceholder: "••••••••",
  rememberMeLabel: "Remember me",
  forgotPasswordLink: "Forgot password?",
  submitButton: "Sign In",
  submittingButton: "Signing in...",
  invitationNotice: {
    text: "Don't have an account?",
    emphasis: "Skyll is invitation-only.",
    instruction: "Contact your administrator for an invitation.",
  },
  securityNotice: "Your data is protected with enterprise-grade encryption",
} as const;

/**
 * Branding content for right panel
 */
export const BRANDING = {
  welcomeHeading: "Welcome back!",
  accountText: "Sign in to your",
  brandName: "Skyll account",
  description:
    "Track your projects, submit requests, and communicate with your dedicated team. Your central hub for everything Skyll is building for you.",
  trustBadges: [
    { icon: "shield", label: "Secure & Compliant" },
    { icon: "lock", label: "Enterprise-Ready" },
  ],
} as const;

/**
 * Toast messages
 */
export const TOAST_MESSAGES = {
  success: "Welcome back!",
  ...COMMON_TOAST_MESSAGES,
} as const;

/**
 * Routes
 */
export const ROUTES = {
  dashboard: COMMON_ROUTES.dashboard,
  resetPassword: "/auth/reset-password",
  terms: COMMON_ROUTES.terms,
  privacy: COMMON_ROUTES.privacy,
} as const;
