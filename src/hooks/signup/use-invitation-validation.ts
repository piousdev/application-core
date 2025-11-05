/**
 * Invitation validation hook
 * Handles invitation token validation with dev mode bypass
 */

"use client";

import { useCallback, useEffect, useState } from "react";
import { isDevModeBypassEnabled, logDevModeBypass } from "@/lib/dev-mode";
import { API_ERRORS } from "@/lib/signup/constants";
import type { InvitationData } from "@/lib/signup/types";

interface UseInvitationValidationReturn {
  isValidating: boolean;
  validationError: string | null;
  invitationData: InvitationData | null;
}

/**
 * Hook for invitation validation
 * Includes dev mode bypass for testing
 */
export function useInvitationValidation(
  token: string | null,
): UseInvitationValidationReturn {
  const [isValidating, setIsValidating] = useState(true);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [invitationData, setInvitationData] = useState<InvitationData | null>(
    null,
  );

  const validateInvitation = useCallback(async (): Promise<void> => {
    // DEV MODE BYPASS: Skip validation in development
    if (isDevModeBypassEnabled()) {
      logDevModeBypass("Invitation validation");
      setInvitationData({
        email: "dev@example.com",
        clientId: "dev-client-id",
        role: "user",
      });
      setValidationError(null);
      setIsValidating(false);
      return;
    }

    if (!token) {
      setValidationError(API_ERRORS.noToken);
      setIsValidating(false);
      return;
    }

    setIsValidating(true);
    setValidationError(null);

    try {
      const response = await fetch(
        `/api/invitations/validate?token=${encodeURIComponent(token)}`,
      );
      const data = await response.json();

      if (!response.ok) {
        setValidationError(data.error || API_ERRORS.invalidInvitation);
        return;
      }

      if (data.valid && data.invitation) {
        setInvitationData(data.invitation);
      } else {
        setValidationError(data.error || API_ERRORS.invalidInvitation);
      }
    } catch (error) {
      console.error("Error validating invitation:", error);
      setValidationError(API_ERRORS.validationFailed);
    } finally {
      setIsValidating(false);
    }
  }, [token]);

  useEffect(() => {
    validateInvitation();
  }, [validateInvitation]);

  return {
    isValidating,
    validationError,
    invitationData,
  };
}
