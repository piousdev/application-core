/**
 * Pending state component
 * Displays awaiting verification message with resend option
 */

import { AlertCircle, Loader2, Mail } from "lucide-react";
import Link from "next/link";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ROUTES, UI_TEXT } from "@/lib/verify-email/constants";

interface PendingStateProps {
  userEmail: string | null;
  sessionEmail: string | null | undefined;
  isResending: boolean;
  onResend: () => void;
}

export function PendingState({
  userEmail,
  sessionEmail,
  isResending,
  onResend,
}: PendingStateProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Mail className="size-5 text-primary" />
          {UI_TEXT.heading}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <p className="text-muted-foreground">{UI_TEXT.pendingMessage}</p>
          <div className="rounded-lg border bg-muted/50 p-4">
            <p className="text-sm font-medium text-foreground">
              {userEmail || sessionEmail || "your email address"}
            </p>
          </div>
          <p className="text-sm text-muted-foreground">
            {UI_TEXT.pendingInstructions}
          </p>
          <Alert className="border-info/20 bg-info/10">
            <AlertCircle className="size-4 text-info" />
            <AlertDescription className="text-info-foreground/90">
              <strong>{UI_TEXT.didntReceivePrompt}</strong>{" "}
              {UI_TEXT.didntReceiveMessage}
            </AlertDescription>
          </Alert>
        </div>
        <Button
          onClick={onResend}
          disabled={isResending}
          variant="outline"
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
        <div className="pt-4 text-center">
          <Button asChild variant="ghost" size="sm">
            <Link href={ROUTES.login}>{UI_TEXT.backToLogin}</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
