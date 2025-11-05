/**
 * Branding component
 * Right side panel with brand messaging
 */

import { Lock, Shield } from "lucide-react";
import { BRANDING } from "@/lib/login/constants";

export function Branding() {
  return (
    <div className="relative hidden flex-col justify-center bg-gradient-to-br from-primary/90 to-primary p-16 text-primary-foreground lg:flex lg:w-3/5">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-6 font-display text-5xl font-bold leading-tight">
          {BRANDING.welcomeHeading}
          <br />
          {BRANDING.accountText}
          <br />
          <span className="underline decoration-primary-foreground/30 underline-offset-8">
            {BRANDING.brandName}
          </span>
        </h1>
        <p className="text-lg leading-relaxed opacity-90">
          {BRANDING.description}
        </p>

        {/* Trust indicators */}
        <div className="mt-8 flex flex-wrap gap-4">
          {BRANDING.trustBadges.map((badge) => (
            <div
              key={badge.label}
              className="flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-2 backdrop-blur-sm"
            >
              {badge.icon === "shield" ? (
                <Shield className="size-4" />
              ) : (
                <Lock className="size-4" />
              )}
              <span className="text-sm font-medium">{badge.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
    </div>
  );
}
