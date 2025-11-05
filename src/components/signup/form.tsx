/**
 * Signup form component
 * Pure orchestration - delegates to state components
 */

"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { useInvitationValidation } from "@/hooks/signup/use-invitation-validation";
import { useSignup } from "@/hooks/signup/use-signup";
import { type SignupFormValues, signupSchema } from "@/lib/signup/schema";
import { Branding } from "./branding";
import { ErrorState } from "./error-state";
import { LoadingState } from "./loading-state";
import { SignupFields } from "./signup-fields";

export function SignupForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const { isValidating, validationError, invitationData } =
    useInvitationValidation(token);

  const { isLoading, handleSubmit } = useSignup(token);

  const form = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: invitationData?.email || "",
      password: "",
      confirmPassword: "",
      agreeToTerms: false,
      agreeToDataProcessing: false,
    },
  });

  // Update email when invitation data loads
  if (
    invitationData?.email &&
    form.getValues("email") !== invitationData.email
  ) {
    form.setValue("email", invitationData.email);
  }

  if (isValidating) {
    return <LoadingState />;
  }

  if (validationError) {
    return <ErrorState error={validationError} />;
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

          <SignupFields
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
