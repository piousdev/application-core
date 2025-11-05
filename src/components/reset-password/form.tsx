/**
 * Reset password form component
 * Pure orchestration - delegates to state components
 */

"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { useResetPassword } from "@/hooks/reset-password/use-reset-password";
import {
  type ResetPasswordFormValues,
  resetPasswordSchema,
} from "@/lib/reset-password/schema";
import { Branding } from "./branding";
import { RequestForm } from "./request-form";
import { SuccessState } from "./success-state";

export function ResetPasswordForm() {
  const { isLoading, emailSent, sentEmail, handleSubmit, resetForm } =
    useResetPassword();

  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { email: "" },
  });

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

          {!emailSent ? (
            <RequestForm
              form={form}
              isLoading={isLoading}
              onSubmit={handleSubmit}
            />
          ) : (
            <SuccessState email={sentEmail} onReset={resetForm} />
          )}
        </div>
      </div>

      <Branding />
    </div>
  );
}
