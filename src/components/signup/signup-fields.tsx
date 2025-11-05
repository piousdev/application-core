/**
 * Signup fields component
 * All form fields for signup
 */

import { Loader2 } from "lucide-react";
import Link from "next/link";
import type { UseFormReturn } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { ROUTES, UI_TEXT } from "@/lib/signup/constants";
import type { SignupFormValues } from "@/lib/signup/schema";
import { GDPRConsentCheckboxes } from "./gdpr-checkboxes";
import { PasswordStrengthIndicator } from "./password-strength";

interface SignupFieldsProps {
  form: UseFormReturn<SignupFormValues>;
  isLoading: boolean;
  onSubmit: (values: SignupFormValues) => void;
}

export function SignupFields({ form, isLoading, onSubmit }: SignupFieldsProps) {
  const password = form.watch("password");

  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-foreground">
          {UI_TEXT.heading}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {UI_TEXT.subheading}
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          {/* Email (read-only from invitation) */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{UI_TEXT.emailLabel}</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    disabled
                    className="bg-muted/50"
                    {...field}
                  />
                </FormControl>
                <FormDescription className="text-xs">
                  {UI_TEXT.emailHelper}
                </FormDescription>
              </FormItem>
            )}
          />

          {/* Name */}
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{UI_TEXT.nameLabel}</FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    placeholder={UI_TEXT.namePlaceholder}
                    autoComplete="name"
                    disabled={isLoading}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Password with strength indicator */}
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{UI_TEXT.passwordLabel}</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder={UI_TEXT.passwordPlaceholder}
                    autoComplete="new-password"
                    disabled={isLoading}
                    {...field}
                  />
                </FormControl>
                {password && (
                  <FormDescription>
                    <PasswordStrengthIndicator password={password} />
                  </FormDescription>
                )}
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Confirm Password */}
          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{UI_TEXT.confirmPasswordLabel}</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder={UI_TEXT.passwordPlaceholder}
                    autoComplete="new-password"
                    disabled={isLoading}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* GDPR Consent Checkboxes */}
          <GDPRConsentCheckboxes control={form.control} isLoading={isLoading} />

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full"
            size="lg"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                {UI_TEXT.submittingButton}
              </>
            ) : (
              UI_TEXT.submitButton
            )}
          </Button>

          {/* Already have account */}
          <p className="text-center text-xs text-muted-foreground">
            {UI_TEXT.alreadyHaveAccount}{" "}
            <Link
              href={ROUTES.login}
              className="font-medium text-primary hover:underline"
            >
              {UI_TEXT.signInLink}
            </Link>
          </p>
        </form>
      </Form>
    </>
  );
}
