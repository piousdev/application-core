/**
 * Success state component
 * Displays confirmation that reset email was sent
 */

import { CheckCircle2, Mail } from "lucide-react";
import Link from "next/link";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { ROUTES, UI_TEXT } from "@/lib/reset-password/constants";

interface SuccessStateProps {
  email: string;
  onReset: () => void;
}

export function SuccessState({ email, onReset }: SuccessStateProps) {
  return (
    <div className="space-y-6">
      <div className="flex size-16 items-center justify-center rounded-full bg-success/10">
        <CheckCircle2 className="size-8 text-success" />
      </div>
      <div>
        <h1 className="text-2xl font-semibold text-foreground">
          {UI_TEXT.successHeading}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {UI_TEXT.successSubheading}
        </p>
      </div>
      <div className="rounded-lg border bg-muted/50 p-4">
        <div className="flex items-center gap-3">
          <Mail className="size-4 text-muted-foreground" />
          <p className="text-sm font-medium text-foreground">{email}</p>
        </div>
      </div>
      <Alert className="border-info/20 bg-info/10">
        <AlertDescription className="text-info-foreground/90">
          {UI_TEXT.expiryNotice} <strong>{UI_TEXT.expiryDuration}</strong>.{" "}
          {UI_TEXT.spamNotice}
        </AlertDescription>
      </Alert>
      <div className="space-y-3">
        <Button onClick={onReset} variant="outline" className="w-full">
          {UI_TEXT.differentEmailButton}
        </Button>
        <div className="text-center">
          <Button asChild variant="ghost" size="sm">
            <Link href={ROUTES.login}>{UI_TEXT.backToLogin}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
