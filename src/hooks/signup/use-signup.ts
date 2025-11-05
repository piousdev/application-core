/**
 * Signup hook
 * Business logic for signup form submission
 */

"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { ROUTES, TOAST_MESSAGES } from "@/lib/signup/constants";
import type { SignupFormValues } from "@/lib/signup/schema";

interface UseSignupReturn {
  isLoading: boolean;
  handleSubmit: (values: SignupFormValues) => Promise<void>;
}

/**
 * Hook for signup form submission
 * Handles account creation and navigation
 */
export function useSignup(token: string | null): UseSignupReturn {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = useCallback(
    async (values: SignupFormValues): Promise<void> => {
      if (!token) {
        toast.error(TOAST_MESSAGES.invalidToken);
        return;
      }

      setIsLoading(true);

      try {
        const { data, error } = await authClient.signUp.email({
          email: values.email,
          password: values.password,
          name: values.name,
          callbackURL: ROUTES.dashboard,
        });

        if (error) {
          toast.error(error.message || TOAST_MESSAGES.genericError);
          return;
        }

        if (data) {
          toast.success(TOAST_MESSAGES.success);
          router.push(ROUTES.login);
        }
      } catch (error) {
        toast.error(TOAST_MESSAGES.genericError);
        console.error("Signup error:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [token, router],
  );

  return {
    isLoading,
    handleSubmit,
  };
}
