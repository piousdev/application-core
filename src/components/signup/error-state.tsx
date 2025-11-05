/**
 * Error state component
 * Displays error when invitation token is invalid
 */

import { AlertCircle } from "lucide-react";
import Link from "next/link";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { ROUTES, UI_TEXT, VALIDATION_STATES } from "@/lib/signup/constants";

interface ErrorStateProps {
  error: string;
}

export function ErrorState({ error }: ErrorStateProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
            {VALIDATION_STATES.error.title}
          </h2>
        </div>

        <Alert variant="destructive">
          <AlertCircle className="size-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>

        <p className="text-center text-sm text-muted-foreground">
          {VALIDATION_STATES.error.instruction}
        </p>

        <Button asChild variant="outline" className="w-full">
          <Link href={ROUTES.login}>{UI_TEXT.backToLogin}</Link>
        </Button>
      </div>
    </div>
  );
}
