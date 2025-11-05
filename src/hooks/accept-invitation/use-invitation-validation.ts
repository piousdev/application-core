/**
 * Accept invitation validation hook
 * Handles invitation token validation and state management
 */

"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { ROUTES } from "@/lib/accept-invitation/constants";
import type { InvitationData } from "@/lib/accept-invitation/types";

interface UseInvitationValidationReturn {
  isValidating: boolean;
  invitation: InvitationData | null;
  error: string | null;
  handleAccept: () => void;
}

export function useInvitationValidation(
  token: string | null,
): UseInvitationValidationReturn {
  const router = useRouter();
  const [isValidating, setIsValidating] = useState(true);
  const [invitation, setInvitation] = useState<InvitationData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      setError("No invitation token provided");
      setIsValidating(false);
      return;
    }

    const validateInvitation = async () => {
      try {
        const response = await fetch(
          `/api/invitations/validate?token=${token}`,
        );
        const data = await response.json();

        if (!response.ok) {
          setError(data.error || "Invalid or expired invitation");
          return;
        }

        if (data.valid) {
          setInvitation(data.invitation);
        } else {
          setError(data.error || "Invalid invitation");
        }
      } catch (error) {
        console.error("Error validating invitation:", error);
        setError("Failed to validate invitation. Please try again.");
      } finally {
        setIsValidating(false);
      }
    };

    validateInvitation();
  }, [token]);

  const handleAccept = useCallback(() => {
    if (!token) return;
    router.push(`${ROUTES.signup}?token=${token}`);
  }, [token, router]);

  return {
    isValidating,
    invitation,
    error,
    handleAccept,
  };
}
