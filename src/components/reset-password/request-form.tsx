/**
 * Reset password request form component
 * Email input form for requesting password reset
 */

import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import type { UseFormReturn } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { ROUTES, UI_TEXT } from "@/lib/reset-password/constants";
import type { ResetPasswordFormValues } from "@/lib/reset-password/schema";

interface RequestFormProps {
  form: UseFormReturn<ResetPasswordFormValues>;
  isLoading: boolean;
  onSubmit: (values: ResetPasswordFormValues) => void;
}

export function RequestForm({ form, isLoading, onSubmit }: RequestFormProps) {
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
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{UI_TEXT.emailLabel}</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder={UI_TEXT.emailPlaceholder}
                    autoComplete="email"
                    disabled={isLoading}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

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

          <div className="text-center">
            <Button asChild variant="ghost" size="sm">
              <Link href={ROUTES.login}>
                <ArrowLeft className="mr-2 size-4" />
                {UI_TEXT.backToLogin}
              </Link>
            </Button>
          </div>
        </form>
      </Form>
    </>
  );
}
