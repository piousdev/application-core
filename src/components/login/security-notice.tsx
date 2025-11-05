/**
 * Security notice component
 * Displays encryption security message
 */

import { Shield } from "lucide-react";
import { UI_TEXT } from "@/lib/login/constants";

export function SecurityNotice() {
  return (
    <div className="mb-6 flex items-start gap-3 rounded-lg border border-success/30 bg-success/10 p-3">
      <Shield className="mt-0.5 size-4 shrink-0 text-success" />
      <p className="text-xs font-medium text-foreground">
        {UI_TEXT.securityNotice}
      </p>
    </div>
  );
}
