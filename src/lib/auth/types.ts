/**
 * Common auth type definitions
 * Shared across authentication features
 */

/**
 * Form submission state
 */
export interface FormState {
  isSubmitting: boolean;
  error: string | null;
  success: boolean;
}

/**
 * Password validation result
 */
export interface PasswordValidation {
  minLength: boolean;
  uppercase: boolean;
  lowercase: boolean;
  number: boolean;
  specialChar: boolean;
}

/**
 * Password strength
 */
export interface PasswordStrength {
  value: number; // 0-100
  label: "weak" | "fair" | "good" | "strong";
}

/**
 * Auth redirect options
 */
export interface AuthRedirectOptions {
  destination?: string;
  replace?: boolean;
  callbackUrl?: string | null;
}

/**
 * Invitation validation result
 */
export interface InvitationValidation {
  isValid: boolean;
  email?: string;
  clientId?: string;
  role?: string;
  error?: string;
}

/**
 * Email verification status
 */
export interface EmailVerificationStatus {
  isVerified: boolean;
  canResend: boolean;
  cooldownSeconds?: number;
}
