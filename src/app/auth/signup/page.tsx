/**
 * Signup page
 * Server component - handles metadata only
 */

import { SignupForm } from "@/components/signup/form-wrapper";
import { SIGNUP_METADATA } from "@/lib/signup/constants";

/**
 * Page metadata
 */
export const metadata = SIGNUP_METADATA;
export const dynamic = "force-dynamic";

/**
 * Signup page
 */
export default function SignupPage() {
  return <SignupForm />;
}
