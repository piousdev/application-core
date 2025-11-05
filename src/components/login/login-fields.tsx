/**
 * Login fields component
 * All form fields for login
 */

import { Loader2, Lock } from "lucide-react";
import Link from "next/link";
import type { UseFormReturn } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { ROUTES, UI_TEXT } from "@/lib/login/constants";
import type { LoginFormValues } from "@/lib/login/schema";
import { InvitationNotice } from "./invitation-notice";
import { PrivacyLinks } from "./privacy-links";

interface LoginFieldsProps {
  form: UseFormReturn<LoginFormValues>;
  isLoading: boolean;
  onSubmit: (values: LoginFormValues) => void;
}

export function LoginFields({ form, isLoading, onSubmit }: LoginFieldsProps) {
  return (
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
                  autoComplete="current-password"
                  disabled={isLoading}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex items-center justify-between">
          <FormField
            control={form.control}
            name="rememberMe"
            render={({ field }) => (
              <FormItem className="flex items-center space-x-2 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    disabled={isLoading}
                  />
                </FormControl>
                <FormLabel className="cursor-pointer text-sm font-normal">
                  {UI_TEXT.rememberMeLabel}
                </FormLabel>
              </FormItem>
            )}
          />

          <Link
            href={ROUTES.resetPassword}
            className="text-sm font-medium text-primary transition-colors hover:text-primary/80 hover:underline"
          >
            {UI_TEXT.forgotPasswordLink}
          </Link>
        </div>

        <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 size-4 animate-spin" />
              {UI_TEXT.submittingButton}
            </>
          ) : (
            <>
              <Lock className="mr-2 size-4" />
              {UI_TEXT.submitButton}
            </>
          )}
        </Button>

        <InvitationNotice />
        <PrivacyLinks />
      </form>
    </Form>
  );
}
