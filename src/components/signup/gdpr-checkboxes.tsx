/**
 * GDPR consent checkboxes component
 * Legal compliance checkboxes for terms and data processing
 */

import Link from "next/link";
import type { Control } from "react-hook-form";
import { Checkbox } from "@/components/ui/checkbox";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { GDPR_CONTENT, ROUTES } from "@/lib/signup/constants";
import type { SignupFormValues } from "@/lib/signup/schema";

interface GDPRConsentCheckboxesProps {
  control: Control<SignupFormValues>;
  isLoading: boolean;
}

export function GDPRConsentCheckboxes({
  control,
  isLoading,
}: GDPRConsentCheckboxesProps) {
  return (
    <div className="space-y-4">
      {/* Terms and Privacy consent */}
      <FormField
        control={control}
        name="agreeToTerms"
        render={({ field }) => (
          <FormItem className="flex flex-row items-start gap-3 space-y-0 rounded-lg border border-border bg-muted/30 p-4">
            <FormControl>
              <Checkbox
                checked={field.value}
                onCheckedChange={field.onChange}
                disabled={isLoading}
                className="mt-0.5"
              />
            </FormControl>
            <div className="flex-1 space-y-1">
              <FormLabel className="cursor-pointer text-sm font-normal leading-relaxed text-foreground">
                {GDPR_CONTENT.termsConsent.label}{" "}
                <Link
                  href={ROUTES.terms}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary underline-offset-2 hover:underline"
                >
                  {GDPR_CONTENT.termsConsent.termsLink}
                </Link>{" "}
                {GDPR_CONTENT.termsConsent.and}{" "}
                <Link
                  href={ROUTES.privacy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary underline-offset-2 hover:underline"
                >
                  {GDPR_CONTENT.termsConsent.privacyLink}
                </Link>
              </FormLabel>
            </div>
          </FormItem>
        )}
      />

      {/* Data processing consent */}
      <FormField
        control={control}
        name="agreeToDataProcessing"
        render={({ field }) => (
          <FormItem className="flex flex-row items-start gap-3 space-y-0 rounded-lg border border-border bg-muted/30 p-4">
            <FormControl>
              <Checkbox
                checked={field.value}
                onCheckedChange={field.onChange}
                disabled={isLoading}
                className="mt-0.5"
              />
            </FormControl>
            <div className="flex-1 space-y-1">
              <FormLabel className="cursor-pointer text-sm font-normal leading-relaxed text-foreground">
                {GDPR_CONTENT.dataProcessingConsent.label}
              </FormLabel>
            </div>
          </FormItem>
        )}
      />
    </div>
  );
}
