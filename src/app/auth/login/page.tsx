/**
 * Login page
 * Server component - handles metadata and layout
 * ALWAYS server component (never "use client")
 * Delegates interactivity to LoginForm client component
 */

import { LoginForm } from "@/components/login/form";
import { LOGIN_METADATA } from "@/lib/login/constants";

/**
 * Page metadata
 */
export const metadata = LOGIN_METADATA;

/**
 * Login page
 */
export default function LoginPage() {
  return <LoginForm />;
}
