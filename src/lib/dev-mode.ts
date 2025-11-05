/**
 * Development mode utilities
 * Allows bypassing authentication checks for testing
 */

/**
 * Check if application is running in development mode
 */
export function isDevMode(): boolean {
  return process.env.NODE_ENV === "development";
}

/**
 * Check if dev mode bypass is enabled
 * Set DEV_MODE_BYPASS=true in .env.local to enable
 */
export function isDevModeBypassEnabled(): boolean {
  return isDevMode() && process.env.NEXT_PUBLIC_DEV_MODE_BYPASS === "true";
}

/**
 * Log dev mode bypass usage (for security awareness)
 */
export function logDevModeBypass(feature: string): void {
  if (isDevModeBypassEnabled()) {
    console.warn(
      `🚧 DEV MODE BYPASS: ${feature} validation skipped. This should NEVER happen in production!`,
    );
  }
}
