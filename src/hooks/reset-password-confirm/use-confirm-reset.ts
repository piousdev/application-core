/**
 * Confirm reset password hook
 */

"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { ROUTES, TOAST_MESSAGES } from "@/lib/reset-password-confirm/constants";
import type { ConfirmResetFormValues } from "@/lib/reset-password-confirm/schema";

interface UseConfirmResetReturn {
  isLoading: boolean;
  resetSuccess: boolean;
  tokenError: string | null;
  handleSubmit: (values: ConfirmResetFormValues) => Promise<void>;
}

export function useConfirmReset(token: string | null): UseConfirmResetReturn {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);
  const [tokenError, setTokenError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      setTokenError("No reset token provided");
    }
  }, [token]);

  const handleSubmit = useCallback(
    async (values: ConfirmResetFormValues): Promise<void> => {
      if (!token) {
        toast.error(TOAST_MESSAGES.invalidToken);
        return;
      }

      setIsLoading(true);

      try {
        const { error } = await authClient.resetPassword({
          newPassword: values.password,
          token,
        });

        if (error) {
          toast.error(error.message || TOAST_MESSAGES.genericError);
          if (
            error.message?.toLowerCase().includes("expired") ||
            error.message?.toLowerCase().includes("invalid")
          ) {
            setTokenError(error.message);
          }
          return;
        }

        setResetSuccess(true);
        toast.success(TOAST_MESSAGES.success);
        setTimeout(() => router.push(ROUTES.login), 3000);
      } catch (error) {
        toast.error(TOAST_MESSAGES.genericError);
        console.error("Reset password confirm error:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [token, router],
  );

  return { isLoading, resetSuccess, tokenError, handleSubmit };
}
