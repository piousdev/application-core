/**
 * Token error state component
 * Displays error when token is missing or invalid
 */

import { AlertCircle } from "lucide-react";
import Link from "next/link";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { ROUTES, UI_TEXT } from "@/lib/reset-password-confirm/constants";

interface TokenErrorStateProps {
  error: string;
}

export function TokenErrorState({ error }: TokenErrorStateProps) {
  const isNoTokenError = error === "No reset token provided";

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
            Skyll
          </h2>
        </div>
        <Alert variant="destructive">
          <AlertCircle className="size-4" />
          <AlertDescription>
            {isNoTokenError ? UI_TEXT.tokenErrorMessage : error}
          </AlertDescription>
        </Alert>
        <div className="space-y-3">
          <Button asChild className="w-full">
            <Link href={ROUTES.resetPassword}>
              {UI_TEXT.requestNewLinkButton}
            </Link>
          </Button>
          <div className="text-center">
            <Button asChild variant="ghost" size="sm">
              <Link href={ROUTES.login}>{UI_TEXT.backToLogin}</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
