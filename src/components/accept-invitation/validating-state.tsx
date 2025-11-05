/**
 * Validating state component
 * Displays loading state while invitation is being validated
 */

import { Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { UI_TEXT } from "@/lib/accept-invitation/constants";

export function ValidatingState() {
  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center py-12">
        <Loader2 className="mb-4 size-12 animate-spin text-primary" />
        <p className="text-muted-foreground">{UI_TEXT.validatingMessage}</p>
      </CardContent>
    </Card>
  );
}
