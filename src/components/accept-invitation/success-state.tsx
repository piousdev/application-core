/**
 * Success state component
 * Displays invitation details and accept button
 */

import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ROUTES, UI_TEXT } from "@/lib/accept-invitation/constants";
import type { InvitationData } from "@/lib/accept-invitation/types";
import { ExpiryNotice } from "./expiry-notice";
import { InvitationDetails } from "./invitation-details";

interface SuccessStateProps {
  invitation: InvitationData;
  onAccept: () => void;
}

export function SuccessState({ invitation, onAccept }: SuccessStateProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-success">
          <CheckCircle2 className="size-5" />
          {UI_TEXT.successTitle}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            {UI_TEXT.successMessage}
          </p>
          <InvitationDetails invitation={invitation} />
          <ExpiryNotice expiresAt={invitation.expiresAt} />
        </div>

        <Button onClick={onAccept} className="w-full" size="lg">
          {UI_TEXT.acceptButton}
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          {UI_TEXT.alreadyHaveAccount}{" "}
          <Link
            href={ROUTES.login}
            className="font-medium text-primary hover:underline"
          >
            {UI_TEXT.signInLink}
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
