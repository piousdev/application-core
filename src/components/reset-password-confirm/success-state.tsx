/**
 * Success state component
 * Displays confirmation that password was reset successfully
 */

import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { ROUTES, UI_TEXT } from "@/lib/reset-password-confirm/constants";

export function SuccessState() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md space-y-6 text-center">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
            Skyll
          </h2>
        </div>
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-success/10">
          <CheckCircle2 className="size-8 text-success" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold text-foreground">
            {UI_TEXT.successHeading}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {UI_TEXT.successMessage}
          </p>
        </div>
        <Alert className="border-success/30 bg-success/10">
          <CheckCircle2 className="size-4 text-success" />
          <AlertDescription className="font-medium text-foreground">
            {UI_TEXT.successRedirectMessage}
          </AlertDescription>
        </Alert>
        <Button asChild className="w-full">
          <Link href={ROUTES.login}>{UI_TEXT.signInButton}</Link>
        </Button>
      </div>
    </div>
  );
}
