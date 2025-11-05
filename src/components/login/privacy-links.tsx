/**
 * Privacy links component
 * Displays terms and privacy policy links
 */

import Link from "next/link";
import { ROUTES } from "@/lib/login/constants";

export function PrivacyLinks() {
  return (
    <p className="text-center text-xs text-muted-foreground">
      By signing in, you agree to our{" "}
      <Link
        href={ROUTES.terms}
        className="font-medium text-primary hover:underline"
        target="_blank"
      >
        Terms of Service
      </Link>{" "}
      and{" "}
      <Link
        href={ROUTES.privacy}
        className="font-medium text-primary hover:underline"
        target="_blank"
      >
        Privacy Policy
      </Link>
    </p>
  );
}
