/**
 * Wrapper component to handle useSearchParams with Suspense boundary
 */

"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { AuthPageSkeleton } from "@/components/auth/loading-skeleton";
import { VerifyEmailFormContent } from "./form-content";

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  return <VerifyEmailFormContent token={token} />;
}

export function VerifyEmailForm() {
  return (
    <Suspense fallback={<AuthPageSkeleton />}>
      <VerifyEmailContent />
    </Suspense>
  );
}
