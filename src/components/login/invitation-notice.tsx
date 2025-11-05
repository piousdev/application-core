/**
 * Invitation notice component
 * Displays invitation-only message
 */

import { UI_TEXT } from "@/lib/login/constants";

export function InvitationNotice() {
  return (
    <div className="rounded-lg border bg-muted/50 p-4">
      <p className="text-center text-xs text-muted-foreground">
        {UI_TEXT.invitationNotice.text}{" "}
        <span className="font-medium text-foreground">
          {UI_TEXT.invitationNotice.emphasis}
        </span>
        <br />
        {UI_TEXT.invitationNotice.instruction}
      </p>
    </div>
  );
}
