/**
 * Global auth constants
 * Shared across authentication features
 */

/**
 * Default redirect destinations
 */
export const AUTH_ROUTES = {
  LOGIN: "/auth/login",
  SIGNUP: "/auth/signup",
  VERIFY_EMAIL: "/auth/verify-email",
  RESET_PASSWORD: "/auth/reset-password",
  RESET_PASSWORD_CONFIRM: "/auth/reset-password/confirm",
  ACCEPT_INVITATION: "/auth/accept-invitation",
  DASHBOARD: "/dashboard",
} as const;

/**
 * Session configuration
 */
export const SESSION_CONFIG = {
  DEFAULT_EXPIRY_DAYS: 7,
  ROTATION_HOURS: 24,
} as const;

/**
 * Token expiration times (in milliseconds)
 */
export const TOKEN_EXPIRY = {
  PASSWORD_RESET: 60 * 60 * 1000, // 1 hour
  EMAIL_VERIFICATION: 24 * 60 * 60 * 1000, // 24 hours
  INVITATION: 7 * 24 * 60 * 60 * 1000, // 7 days
} as const;

/**
 * Rate limiting
 */
export const RATE_LIMITS = {
  LOGIN_ATTEMPTS: 5,
  PASSWORD_RESET_REQUESTS: 3,
  EMAIL_VERIFICATION_REQUESTS: 5,
  LOCKOUT_DURATION_MINUTES: 15,
} as const;

/**
 * Password requirements (displayed to users)
 */
export const PASSWORD_REQUIREMENTS = [
  "At least 8 characters long",
  "One uppercase letter (A-Z)",
  "One lowercase letter (a-z)",
  "One number (0-9)",
] as const;

/**
 * Cookie names
 */
export const COOKIE_NAMES = {
  SESSION: "better-auth.session_token",
  CSRF: "better-auth.csrf_token",
} as const;

/**
 * Query parameter names
 */
export const QUERY_PARAMS = {
  CALLBACK_URL: "callbackUrl",
  TOKEN: "token",
  EMAIL: "email",
  ERROR: "error",
} as const;

/**
 * Common toast messages used across all auth pages
 * Reduces duplication (DRY principle)
 */
export const COMMON_TOAST_MESSAGES = {
  genericError: "An unexpected error occurred. Please try again.",
} as const;

/**
 * Common routes used across multiple auth pages
 * Ensures consistency across all auth flows
 */
export const COMMON_ROUTES = {
  login: "/auth/login",
  dashboard: "/dashboard",
  terms: "/terms",
  privacy: "/privacy",
} as const;

/**
 * Common metadata properties
 * Applied to all auth pages for SEO consistency
 */
export const COMMON_METADATA = {
  robots: "noindex, nofollow" as const,
} as const;
