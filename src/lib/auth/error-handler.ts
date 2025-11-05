/**
 * Error message mapping utilities
 * Provides user-friendly error messages for auth operations
 */

/**
 * Common authentication error codes
 */
export const AUTH_ERROR_CODES = {
  // Login errors
  INVALID_CREDENTIALS: "INVALID_CREDENTIALS",
  USER_NOT_FOUND: "USER_NOT_FOUND",
  ACCOUNT_DISABLED: "ACCOUNT_DISABLED",
  EMAIL_NOT_VERIFIED: "EMAIL_NOT_VERIFIED",

  // Signup errors
  EMAIL_ALREADY_EXISTS: "EMAIL_ALREADY_EXISTS",
  INVALID_INVITATION: "INVALID_INVITATION",
  INVITATION_EXPIRED: "INVITATION_EXPIRED",
  INVITATION_ALREADY_USED: "INVITATION_ALREADY_USED",

  // Password reset errors
  INVALID_TOKEN: "INVALID_TOKEN",
  TOKEN_EXPIRED: "TOKEN_EXPIRED",
  PASSWORD_TOO_WEAK: "PASSWORD_TOO_WEAK",

  // Verification errors
  VERIFICATION_FAILED: "VERIFICATION_FAILED",
  VERIFICATION_EXPIRED: "VERIFICATION_EXPIRED",

  // Generic errors
  NETWORK_ERROR: "NETWORK_ERROR",
  SERVER_ERROR: "SERVER_ERROR",
  UNKNOWN_ERROR: "UNKNOWN_ERROR",
} as const;

export type AuthErrorCode = keyof typeof AUTH_ERROR_CODES;

/**
 * User-friendly error messages
 * Following security best practices (no information leakage)
 */
const ERROR_MESSAGES: Record<string, string> = {
  // Login errors
  INVALID_CREDENTIALS: "Invalid email or password. Please try again.",
  USER_NOT_FOUND: "No account found with this email address.",
  ACCOUNT_DISABLED: "Your account has been disabled. Please contact support.",
  EMAIL_NOT_VERIFIED:
    "Please verify your email address before signing in. Check your inbox for the verification link.",

  // Signup errors
  EMAIL_ALREADY_EXISTS:
    "An account with this email address already exists. Please sign in or use a different email.",
  INVALID_INVITATION:
    "This invitation link is invalid. Please contact your administrator for a new invitation.",
  INVITATION_EXPIRED:
    "This invitation has expired. Please request a new invitation from your administrator.",
  INVITATION_ALREADY_USED:
    "This invitation has already been used. Please sign in or contact support if you need assistance.",

  // Password reset errors
  INVALID_TOKEN:
    "This password reset link is invalid or has already been used. Please request a new one.",
  TOKEN_EXPIRED:
    "This password reset link has expired. Please request a new one.",
  PASSWORD_TOO_WEAK:
    "Password does not meet security requirements. Please choose a stronger password.",

  // Verification errors
  VERIFICATION_FAILED:
    "Email verification failed. Please try again or request a new verification link.",
  VERIFICATION_EXPIRED:
    "This verification link has expired. We'll send you a new one.",

  // Generic errors
  NETWORK_ERROR:
    "Network connection error. Please check your internet connection and try again.",
  SERVER_ERROR:
    "An unexpected error occurred on our end. Please try again in a few moments.",
  UNKNOWN_ERROR: "An unexpected error occurred. Please try again.",
};

/**
 * Get user-friendly error message from error code
 */
export function getErrorMessage(
  errorCode: string | undefined,
  defaultMessage?: string,
): string {
  if (!errorCode) {
    return defaultMessage || ERROR_MESSAGES.UNKNOWN_ERROR;
  }

  return (
    ERROR_MESSAGES[errorCode] || defaultMessage || ERROR_MESSAGES.UNKNOWN_ERROR
  );
}

/**
 * Map Better Auth error to user-friendly message
 * Better Auth returns errors in various formats
 */
export function mapAuthError(error: {
  code?: string;
  message?: string;
}): string {
  // Try to get message from error code first
  if (error.code) {
    return getErrorMessage(error.code);
  }

  // Fall back to error message
  return error.message || ERROR_MESSAGES.UNKNOWN_ERROR;
}

/**
 * Create error response for API routes
 */
export function createErrorResponse(
  errorCode: string,
  statusCode: number = 400,
): Response {
  return Response.json(
    {
      error: getErrorMessage(errorCode),
      code: errorCode,
    },
    { status: statusCode },
  );
}
