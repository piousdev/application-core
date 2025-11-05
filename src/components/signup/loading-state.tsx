/**
 * Loading state component
 * Displays spinner while validating invitation token
 */

import { Loader2 } from "lucide-react";
import { VALIDATION_STATES } from "@/lib/signup/constants";

export function LoadingState() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <Loader2 className="mx-auto mb-4 size-12 animate-spin text-primary" />
        <p className="text-muted-foreground">
          {VALIDATION_STATES.validating.title}
        </p>
      </div>
    </div>
  );
}
