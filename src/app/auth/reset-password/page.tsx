/**
 * Reset password page
 */

import { ResetPasswordForm } from "@/components/reset-password/form";
import { RESET_PASSWORD_METADATA } from "@/lib/reset-password/constants";

export const metadata = RESET_PASSWORD_METADATA;

export default function ResetPasswordPage() {
  return <ResetPasswordForm />;
}
