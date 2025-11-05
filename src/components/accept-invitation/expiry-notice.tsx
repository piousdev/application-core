/**
 * Expiry notice component
 * Displays invitation expiration information
 */

import { UI_TEXT } from "@/lib/accept-invitation/constants";

interface ExpiryNoticeProps {
  expiresAt: string;
}

export function ExpiryNotice({ expiresAt }: ExpiryNoticeProps) {
  const expiryDate = new Date(expiresAt);

  return (
    <div className="rounded-lg border border-info/20 bg-info/10 p-3">
      <p className="text-xs text-info-foreground/90">
        <strong>{UI_TEXT.expiryNote}</strong> {UI_TEXT.expiryMessage}{" "}
        {expiryDate.toLocaleDateString()} at {expiryDate.toLocaleTimeString()}
      </p>
    </div>
  );
}
