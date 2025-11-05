/**
 * Email verification hook
 */

"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { ROUTES, TOAST_MESSAGES } from "@/lib/verify-email/constants";

type VerificationStatus = "pending" | "success" | "error";

interface UseEmailVerificationReturn {
  isVerifying: boolean;
  isResending: boolean;
  verificationStatus: VerificationStatus;
  userEmail: string | null;
  handleResendVerification: () => Promise<void>;
}

export function useEmailVerification(
  token: string | null,
): UseEmailVerificationReturn {
  const router = useRouter();
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [verificationStatus, setVerificationStatus] =
    useState<VerificationStatus>("pending");
  const [userEmail, setUserEmail] = useState<string | null>(null);

  const { data: session, isPending, refetch } = authClient.useSession();

  const verifyEmail = useCallback(
    async (verificationToken: string): Promise<void> => {
      setIsVerifying(true);

      try {
        const response = await fetch("/api/auth/verify-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token: verificationToken }),
        });

        if (response.ok) {
          setVerificationStatus("success");
          toast.success(TOAST_MESSAGES.verifySuccess);
          await refetch();
          setTimeout(() => router.push(ROUTES.dashboard), 2000);
        } else {
          setVerificationStatus("error");
          toast.error(TOAST_MESSAGES.verifyError);
        }
      } catch (error) {
        console.error("Verification error:", error);
        setVerificationStatus("error");
        toast.error(TOAST_MESSAGES.genericError);
      } finally {
        setIsVerifying(false);
      }
    },
    [router, refetch],
  );

  const handleResendVerification = useCallback(async (): Promise<void> => {
    if (!session?.user?.email) {
      toast.error(TOAST_MESSAGES.signInPrompt);
      return;
    }

    setIsResending(true);

    try {
      const response = await fetch("/api/auth/send-verification-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: session.user.email }),
      });

      if (response.ok) {
        toast.success(TOAST_MESSAGES.resendSuccess);
      } else {
        toast.error(TOAST_MESSAGES.resendError);
      }
    } catch (error) {
      console.error("Resend error:", error);
      toast.error(TOAST_MESSAGES.genericError);
    } finally {
      setIsResending(false);
    }
  }, [session]);

  useEffect(() => {
    if (token) {
      verifyEmail(token);
    } else if (session?.user) {
      setUserEmail(session.user.email);
      if (session.user.emailVerified) {
        toast.success(TOAST_MESSAGES.alreadyVerified);
        router.push(ROUTES.dashboard);
      }
    }
  }, [token, session, verifyEmail, router]);

  return {
    isVerifying: isPending || isVerifying,
    isResending,
    verificationStatus,
    userEmail,
    handleResendVerification,
  };
}
