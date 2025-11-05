/**
 * Loading state component
 * Displays spinner while verifying email
 */

import { Loader2 } from "lucide-react";
import { UI_TEXT } from "@/lib/verify-email/constants";

interface LoadingStateProps {
  hasToken: boolean;
}

export function LoadingState({ hasToken }: LoadingStateProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <Loader2 className="mx-auto mb-4 size-12 animate-spin text-primary" />
        <p className="text-muted-foreground">
          {hasToken ? UI_TEXT.verifyingMessage : UI_TEXT.loadingMessage}
        </p>
      </div>
    </div>
  );
}
