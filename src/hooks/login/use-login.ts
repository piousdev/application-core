/**
 * Login hook
 * Business logic for login form submission
 */

"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { toast } from "sonner";
import { mapAuthError } from "@/lib/auth/error-handler";
import { authClient } from "@/lib/auth-client";
import { ROUTES, TOAST_MESSAGES } from "@/lib/login/constants";
import type { LoginFormValues } from "@/lib/login/schema";

interface UseLoginReturn {
  isLoading: boolean;
  handleSubmit: (values: LoginFormValues) => Promise<void>;
}

/**
 * Hook for login form submission
 * Handles authentication and navigation
 */
export function useLogin(): UseLoginReturn {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = useCallback(
    async (values: LoginFormValues): Promise<void> => {
      setIsLoading(true);

      try {
        const { data, error } = await authClient.signIn.email({
          email: values.email,
          password: values.password,
          rememberMe: values.rememberMe,
        });

        if (error) {
          const message = mapAuthError(error);
          toast.error(message);
          return;
        }

        if (data) {
          toast.success(TOAST_MESSAGES.success);
          router.push(ROUTES.dashboard);
        }
      } catch (error) {
        toast.error(TOAST_MESSAGES.genericError);
        console.error("Login error:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [router],
  );

  return {
    isLoading,
    handleSubmit,
  };
}
