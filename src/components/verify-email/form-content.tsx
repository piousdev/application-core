/**
 * Email verification form component
 * Receives token as prop instead of using useSearchParams directly
 */

"use client";

import { useEmailVerification } from "@/hooks/verify-email/use-email-verification";
import { authClient } from "@/lib/auth-client";
import { ErrorState } from "./error-state";
import { VerifyEmailLayout } from "./layout";
import { LoadingState } from "./loading-state";
import { PendingState } from "./pending-state";
import { SuccessState } from "./success-state";

interface VerifyEmailFormContentProps {
  token: string | null;
}

export function VerifyEmailFormContent({ token }: VerifyEmailFormContentProps) {
  const { data: session } = authClient.useSession();

  const {
    isVerifying,
    isResending,
    verificationStatus,
    userEmail,
    handleResendVerification,
  } = useEmailVerification(token);

  if (isVerifying) {
    return <LoadingState hasToken={!!token} />;
  }

  return (
    <VerifyEmailLayout>
      {verificationStatus === "success" && <SuccessState />}
      {verificationStatus === "error" && (
        <ErrorState
          sessionEmail={session?.user?.email}
          isResending={isResending}
          onResend={handleResendVerification}
        />
      )}
      {verificationStatus === "pending" && (
        <PendingState
          userEmail={userEmail}
          sessionEmail={session?.user?.email}
          isResending={isResending}
          onResend={handleResendVerification}
        />
      )}
    </VerifyEmailLayout>
  );
}
