/**
 * Error state component
 * Displays verification error with resend option
 */

import { AlertCircle, Loader2 } from "lucide-react";
import Link from "next/link";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ROUTES, UI_TEXT } from "@/lib/verify-email/constants";

interface ErrorStateProps {
  sessionEmail: string | null | undefined;
  isResending: boolean;
  onResend: () => void;
}

export function ErrorState({
  sessionEmail,
  isResending,
  onResend,
}: ErrorStateProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-destructive">
          <AlertCircle className="size-5" />
          {UI_TEXT.errorTitle}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert variant="destructive">
          <AlertDescription>{UI_TEXT.errorMessage}</AlertDescription>
        </Alert>
        {sessionEmail && (
          <>
            <p className="text-sm text-muted-foreground">
              {UI_TEXT.resendPrompt}{" "}
              <span className="font-medium text-foreground">
                {sessionEmail}
              </span>
            </p>
            <Button
              onClick={onResend}
              disabled={isResending}
              className="w-full"
            >
              {isResending ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  {UI_TEXT.sendingButton}
                </>
              ) : (
                UI_TEXT.resendButton
              )}
            </Button>
          </>
        )}
        <Button asChild variant="outline" className="w-full">
          <Link href={ROUTES.login}>{UI_TEXT.backToLogin}</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
