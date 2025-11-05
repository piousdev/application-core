/**
 * Verify email page
 */

import { VerifyEmailForm } from "@/components/verify-email/form-wrapper";
import { VERIFY_EMAIL_METADATA } from "@/lib/verify-email/constants";

export const metadata = VERIFY_EMAIL_METADATA;
export const dynamic = "force-dynamic";

export default function VerifyEmailPage() {
  return <VerifyEmailForm />;
}
