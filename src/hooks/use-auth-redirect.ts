/**
 * Post-authentication redirect hook
 * Handles navigation after successful auth operations
 * Following Tell, Don't Ask principle - exposes behavior, not state
 */

"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { AUTH_ROUTES, QUERY_PARAMS } from "@/lib/auth/constants";

export interface UseAuthRedirectOptions {
  /** Default destination if no callback URL provided */
  defaultDestination?: string;
}

export interface UseAuthRedirectReturn {
  /** Redirect to destination (uses callbackUrl from query params if available) */
  redirectAfterAuth: () => void;
  /** Redirect to specific path */
  redirectTo: (path: string, replace?: boolean) => void;
  /** Get the destination URL without redirecting */
  getRedirectDestination: () => string;
}

/**
 * Hook for handling post-authentication redirects
 *
 * @example
 * ```tsx
 * const { redirectAfterAuth } = useAuthRedirect({
 *   defaultDestination: "/dashboard"
 * });
 *
 * // After successful login
 * redirectAfterAuth();
 * ```
 */
export function useAuthRedirect(
  options: UseAuthRedirectOptions = {},
): UseAuthRedirectReturn {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { defaultDestination = AUTH_ROUTES.DASHBOARD } = options;

  /**
   * Get the destination URL from callback param or default
   * ✅ CORRECT: Wrap with useCallback per React documentation
   */
  const getRedirectDestination = useCallback((): string => {
    const callbackUrl = searchParams.get(QUERY_PARAMS.CALLBACK_URL);

    // Validate callback URL is internal (security)
    if (callbackUrl?.startsWith("/")) {
      return callbackUrl;
    }

    return defaultDestination;
  }, [searchParams, defaultDestination]);

  /**
   * Redirect to destination after successful authentication
   * Uses callbackUrl from query params if available
   * ✅ CORRECT: Wrap with useCallback per React documentation
   */
  const redirectAfterAuth = useCallback((): void => {
    const destination = getRedirectDestination();
    router.push(destination);
  }, [router, getRedirectDestination]);

  /**
   * Redirect to specific path
   * ✅ CORRECT: Wrap with useCallback per React documentation
   */
  const redirectTo = useCallback(
    (path: string, replace: boolean = false): void => {
      if (replace) {
        router.replace(path);
      } else {
        router.push(path);
      }
    },
    [router],
  );

  return {
    redirectAfterAuth,
    redirectTo,
    getRedirectDestination,
  };
}
