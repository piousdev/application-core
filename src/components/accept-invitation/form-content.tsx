/**
 * Accept invitation form component
 * Receives token as prop instead of using useSearchParams directly
 */

"use client";

import { useInvitationValidation } from "@/hooks/accept-invitation/use-invitation-validation";
import { ErrorState } from "./error-state";
import { SuccessState } from "./success-state";
import { ValidatingState } from "./validating-state";

interface AcceptInvitationFormContentProps {
  token: string | null;
}

export function AcceptInvitationFormContent({
  token,
}: AcceptInvitationFormContentProps) {
  const { isValidating, invitation, error, handleAccept } =
    useInvitationValidation(token);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
            Skyll
          </h2>
        </div>

        {isValidating && <ValidatingState />}
        {error && <ErrorState error={error} />}
        {invitation && (
          <SuccessState invitation={invitation} onAccept={handleAccept} />
        )}
      </div>
    </div>
  );
}
