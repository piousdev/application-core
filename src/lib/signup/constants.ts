/**
 * Signup constants
 * Metadata, UI text, GDPR content, and static content
 */

import type { Metadata } from "next";
import {
  COMMON_METADATA,
  COMMON_ROUTES,
  COMMON_TOAST_MESSAGES,
} from "@/lib/auth/constants";

/**
 * Signup page metadata
 */
export const SIGNUP_METADATA: Metadata = {
  title: "Create Account | Skyll Client Portal",
  description:
    "Create your Skyll client account to access your projects, submit requests, and work seamlessly with your creative and development team.",
  ...COMMON_METADATA,
};

/**
 * UI text content
 */
export const UI_TEXT = {
  heading: "Create Your Account",
  subheading: "Complete your registration to get started with Skyll",
  emailLabel: "Email Address",
  emailHelper: "Provided by invitation (cannot be changed)",
  nameLabel: "Full Name",
  namePlaceholder: "John Doe",
  passwordLabel: "Password",
  passwordPlaceholder: "••••••••",
  confirmPasswordLabel: "Confirm Password",
  submitButton: "Create Account",
  submittingButton: "Creating account...",
  alreadyHaveAccount: "Already have an account?",
  signInLink: "Sign in",
  backToLogin: "Back to Login",
} as const;

/**
 * GDPR-specific content
 * CRITICAL: Do not modify without legal review
 */
export const GDPR_CONTENT = {
  termsConsent: {
    label: "I agree to the",
    termsLink: "Terms of Service",
    and: "and",
    privacyLink: "Privacy Policy",
  },
  dataProcessingConsent: {
    label:
      "I consent to Skyll processing my personal data as described in the Privacy Policy. You can withdraw this consent at any time.",
  },
} as const;

/**
 * Validation states
 */
export const VALIDATION_STATES = {
  validating: {
    title: "Validating invitation...",
  },
  error: {
    title: "Skyll",
    instruction: "Please contact your administrator for a new invitation.",
  },
} as const;

/**
 * Branding content for right panel
 */
export const BRANDING = {
  heading: "Join",
  brandName: "Skyll",
  description:
    "You've been invited to access your Skyll client portal. Track your projects, submit requests, and stay connected with your creative and development team.",
  features: [
    {
      icon: "shield",
      title: "Always In Sync",
      description: "Real-time updates on your projects and requests",
    },
    {
      icon: "lock",
      title: "Secure & Reliable",
      description: "Enterprise-grade protection for your work and assets",
    },
  ],
} as const;

/**
 * Toast messages
 */
export const TOAST_MESSAGES = {
  success:
    "Account created successfully! Please check your email to verify your account.",
  invalidToken: "Invalid invitation token",
  ...COMMON_TOAST_MESSAGES,
} as const;

/**
 * API error messages
 */
export const API_ERRORS = {
  noToken: "No invitation token provided",
  validationFailed: "Failed to validate invitation. Please try again.",
  invalidInvitation: "Invalid or expired invitation",
  signupFailed: "Failed to create account. Please try again.",
} as const;

/**
 * Routes
 */
export const ROUTES = {
  login: COMMON_ROUTES.login,
  dashboard: COMMON_ROUTES.dashboard,
  terms: COMMON_ROUTES.terms,
  privacy: COMMON_ROUTES.privacy,
} as const;
