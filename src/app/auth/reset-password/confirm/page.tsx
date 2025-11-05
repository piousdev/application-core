/**
 * Reset password confirmation page
 */

import { ConfirmResetForm } from "@/components/reset-password-confirm/form-wrapper";
import { CONFIRM_RESET_METADATA } from "@/lib/reset-password-confirm/constants";

export const metadata = CONFIRM_RESET_METADATA;
export const dynamic = "force-dynamic";

export default function ConfirmResetPasswordPage() {
  return <ConfirmResetForm />;
}
