/**
 * Reset password confirmation form component
 * Pure orchestration - delegates to state components
 */

"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { useConfirmReset } from "@/hooks/reset-password-confirm/use-confirm-reset";
import {
  type ConfirmResetFormValues,
  confirmResetSchema,
} from "@/lib/reset-password-confirm/schema";
import { Branding } from "./branding";
import { ResetForm } from "./reset-form";
import { SuccessState } from "./success-state";
import { TokenErrorState } from "./token-error-state";

export function ConfirmResetForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const { isLoading, resetSuccess, tokenError, handleSubmit } =
    useConfirmReset(token);

  const form = useForm<ConfirmResetFormValues>({
    resolver: zodResolver(confirmResetSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  if (tokenError) {
    return <TokenErrorState error={tokenError} />;
  }

  if (resetSuccess) {
    return <SuccessState />;
  }

  return (
    <div className="flex min-h-screen">
      <div className="flex w-full flex-col justify-center px-8 py-12 lg:w-2/5 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8">
            <Link href="/">
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground transition-colors hover:text-primary">
                Skyll
              </h2>
            </Link>
          </div>

          <ResetForm
            form={form}
            isLoading={isLoading}
            onSubmit={handleSubmit}
          />
        </div>
      </div>

      <Branding />
    </div>
  );
}
