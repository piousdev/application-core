/**
 * Reset password hook
 */

"use client";

import { useCallback, useState } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { ROUTES, TOAST_MESSAGES } from "@/lib/reset-password/constants";
import type { ResetPasswordFormValues } from "@/lib/reset-password/schema";

interface UseResetPasswordReturn {
  isLoading: boolean;
  emailSent: boolean;
  sentEmail: string;
  handleSubmit: (values: ResetPasswordFormValues) => Promise<void>;
  resetForm: () => void;
}

export function useResetPassword(): UseResetPasswordReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [sentEmail, setSentEmail] = useState("");

  const handleSubmit = useCallback(
    async (values: ResetPasswordFormValues): Promise<void> => {
      setIsLoading(true);

      try {
        const { error } = await authClient.forgetPassword({
          email: values.email,
          redirectTo: ROUTES.confirmReset,
        });

        if (error) {
          toast.error(error.message || TOAST_MESSAGES.genericError);
          return;
        }

        setSentEmail(values.email);
        setEmailSent(true);
        toast.success(TOAST_MESSAGES.success);
      } catch (error) {
        toast.error(TOAST_MESSAGES.genericError);
        console.error("Reset password error:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [],
  );

  const resetForm = useCallback((): void => {
    setEmailSent(false);
    setSentEmail("");
  }, []);

  return { isLoading, emailSent, sentEmail, handleSubmit, resetForm };
}
