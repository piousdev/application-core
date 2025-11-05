/**
 * Wrapper component to handle useSearchParams with Suspense boundary
 */

"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { AuthPageSkeleton } from "@/components/auth/loading-skeleton";
import { ConfirmResetFormContent } from "./form-content";

function ResetPasswordConfirmContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  return <ConfirmResetFormContent token={token} />;
}

export function ConfirmResetForm() {
  return (
    <Suspense fallback={<AuthPageSkeleton />}>
      <ResetPasswordConfirmContent />
    </Suspense>
  );
}
