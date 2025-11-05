/**
 * Email verification form component
 * Pure orchestration - delegates to state components
 */

"use client";

import { useSearchParams } from "next/navigation";
import { useEmailVerification } from "@/hooks/verify-email/use-email-verification";
import { authClient } from "@/lib/auth-client";
import { ErrorState } from "./error-state";
import { VerifyEmailLayout } from "./layout";
import { LoadingState } from "./loading-state";
import { PendingState } from "./pending-state";
import { SuccessState } from "./success-state";

export function VerifyEmailForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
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
