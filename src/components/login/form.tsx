/**
 * Login form component
 * Pure orchestration - delegates to field components
 */

"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { useLogin } from "@/hooks/login/use-login";
import { UI_TEXT } from "@/lib/login/constants";
import { type LoginFormValues, loginSchema } from "@/lib/login/schema";
import { Branding } from "./branding";
import { LoginFields } from "./login-fields";
import { SecurityNotice } from "./security-notice";

export function LoginForm() {
  const { isLoading, handleSubmit } = useLogin();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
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

          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-foreground">
              {UI_TEXT.heading}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {UI_TEXT.subheading}
            </p>
          </div>

          <SecurityNotice />

          <LoginFields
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
