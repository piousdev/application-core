/**
 * Accept invitation page
 */

import { AcceptInvitationForm } from "@/components/accept-invitation/form-wrapper";
import { ACCEPT_INVITATION_METADATA } from "@/lib/accept-invitation/constants";

export const metadata = ACCEPT_INVITATION_METADATA;
export const dynamic = "force-dynamic";

export default function AcceptInvitationPage() {
  return <AcceptInvitationForm />;
}
