/**
 * Invitation details component
 * Displays email, role, and client assignment information
 */

import { Building2, Mail, Shield } from "lucide-react";
import { ROLE_LABELS, UI_TEXT } from "@/lib/accept-invitation/constants";
import type { InvitationData } from "@/lib/accept-invitation/types";

interface InvitationDetailsProps {
  invitation: InvitationData;
}

export function InvitationDetails({ invitation }: InvitationDetailsProps) {
  const getRoleLabel = (role: string) => {
    return ROLE_LABELS[role as keyof typeof ROLE_LABELS] || role;
  };

  return (
    <div className="space-y-3 rounded-lg border bg-muted/50 p-4">
      <div className="flex items-start gap-3">
        <Mail className="mt-0.5 size-4 text-muted-foreground" />
        <div className="flex-1">
          <p className="text-xs font-medium text-muted-foreground">
            {UI_TEXT.emailLabel}
          </p>
          <p className="text-sm font-medium text-foreground">
            {invitation.email}
          </p>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <Shield className="mt-0.5 size-4 text-muted-foreground" />
        <div className="flex-1">
          <p className="text-xs font-medium text-muted-foreground">
            {UI_TEXT.roleLabel}
          </p>
          <p className="text-sm font-medium text-foreground">
            {getRoleLabel(invitation.role)}
          </p>
        </div>
      </div>

      {invitation.clientId && (
        <div className="flex items-start gap-3">
          <Building2 className="mt-0.5 size-4 text-muted-foreground" />
          <div className="flex-1">
            <p className="text-xs font-medium text-muted-foreground">
              {UI_TEXT.clientLabel}
            </p>
            <p className="text-sm font-medium text-foreground">
              {UI_TEXT.clientAssigned}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
