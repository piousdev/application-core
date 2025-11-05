/**
 * Branding panel component
 * Right-side branding display for confirm reset page
 */

import { BRANDING } from "@/lib/reset-password-confirm/constants";

export function Branding() {
  return (
    <div className="relative hidden flex-col justify-center bg-gradient-to-br from-primary/90 to-primary p-16 text-primary-foreground lg:flex lg:w-3/5">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-6 font-display text-5xl font-bold leading-tight">
          <span className="underline decoration-primary-foreground/30 underline-offset-8">
            {BRANDING.heading}
          </span>
        </h1>
        <p className="text-lg leading-relaxed opacity-90">
          {BRANDING.description}
        </p>
      </div>
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
    </div>
  );
}
