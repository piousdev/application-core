/**
 * Error state component
 * Displays error information when invitation validation fails
 */

import { XCircle } from "lucide-react";
import Link from "next/link";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ROUTES, UI_TEXT } from "@/lib/accept-invitation/constants";

interface ErrorStateProps {
  error: string;
}

export function ErrorState({ error }: ErrorStateProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-destructive">
          <XCircle className="size-5" />
          {UI_TEXT.errorTitle}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>

        <div className="space-y-2 text-sm text-muted-foreground">
          <p>{UI_TEXT.errorReasons}</p>
          <ul className="ml-6 list-disc space-y-1">
            <li>{UI_TEXT.errorReasonUsed}</li>
            <li>{UI_TEXT.errorReasonExpired}</li>
            <li>{UI_TEXT.errorReasonCancelled}</li>
            <li>{UI_TEXT.errorReasonInvalid}</li>
          </ul>
        </div>

        <div className="pt-4">
          <p className="mb-4 text-sm text-muted-foreground">
            {UI_TEXT.errorInstruction}
          </p>
          <Button asChild variant="outline" className="w-full">
            <Link href={ROUTES.login}>{UI_TEXT.backToLogin}</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
