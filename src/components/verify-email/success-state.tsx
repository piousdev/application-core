/**
 * Success state component
 * Displays successful verification message
 */

import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ROUTES, UI_TEXT } from "@/lib/verify-email/constants";

export function SuccessState() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-success">
          <CheckCircle2 className="size-5" />
          {UI_TEXT.successTitle}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground">{UI_TEXT.successMessage}</p>
        <Alert className="border-success/30 bg-success/10">
          <CheckCircle2 className="size-4 text-success" />
          <AlertDescription className="font-medium text-foreground">
            {UI_TEXT.successRedirectMessage}
          </AlertDescription>
        </Alert>
        <Button asChild className="w-full">
          <Link href={ROUTES.dashboard}>{UI_TEXT.dashboardButton}</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
