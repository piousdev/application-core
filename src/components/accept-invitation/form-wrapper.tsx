/**
 * Wrapper component to handle useSearchParams with Suspense boundary
 */

"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { AuthPageSkeleton } from "@/components/auth/loading-skeleton";
import { AcceptInvitationFormContent } from "./form-content";

function AcceptInvitationContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  return <AcceptInvitationFormContent token={token} />;
}

export function AcceptInvitationForm() {
  return (
    <Suspense fallback={<AuthPageSkeleton />}>
      <AcceptInvitationContent />
    </Suspense>
  );
}
