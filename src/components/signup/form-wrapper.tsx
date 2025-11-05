/**
 * Wrapper component to handle useSearchParams with Suspense boundary
 */

"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { AuthPageSkeleton } from "@/components/auth/loading-skeleton";
import { SignupFormContent } from "./form-content";

function SignupContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  return <SignupFormContent token={token} />;
}

export function SignupForm() {
  return (
    <Suspense fallback={<AuthPageSkeleton />}>
      <SignupContent />
    </Suspense>
  );
}
