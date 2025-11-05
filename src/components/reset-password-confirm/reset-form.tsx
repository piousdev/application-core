/**
 * Reset form component
 * Password input form for resetting password
 */

import { Loader2 } from "lucide-react";
import Link from "next/link";
import type { UseFormReturn } from "react-hook-form";
import { Alert, AlertDescription } from "@/components/ui/alert";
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
import { ROUTES, UI_TEXT } from "@/lib/reset-password-confirm/constants";
import type { ConfirmResetFormValues } from "@/lib/reset-password-confirm/schema";

interface ResetFormProps {
  form: UseFormReturn<ConfirmResetFormValues>;
  isLoading: boolean;
  onSubmit: (values: ConfirmResetFormValues) => void;
}

export function ResetForm({ form, isLoading, onSubmit }: ResetFormProps) {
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
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{UI_TEXT.passwordLabel}</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder={UI_TEXT.passwordPlaceholder}
                    disabled={isLoading}
                    {...field}
                  />
                </FormControl>
                <p className="text-xs text-muted-foreground">
                  {UI_TEXT.passwordHelper}
                </p>
                <FormMessage />
              </FormItem>
            )}
          />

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
                    disabled={isLoading}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Alert className="border-info/20 bg-info/10">
            <AlertDescription className="text-xs text-info-foreground/90">
              <strong>{UI_TEXT.securityTip}</strong> {UI_TEXT.securityTipText}
            </AlertDescription>
          </Alert>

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
              <Link href={ROUTES.login}>{UI_TEXT.backToLogin}</Link>
            </Button>
          </div>
        </form>
      </Form>
    </>
  );
}
