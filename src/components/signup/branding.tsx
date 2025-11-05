/**
 * Branding component
 * Right side panel with brand messaging for signup
 */

import { Lock, Shield } from "lucide-react";
import { BRANDING } from "@/lib/signup/constants";

export function Branding() {
  return (
    <div className="relative hidden flex-col justify-center bg-gradient-to-br from-primary/90 to-primary p-16 text-primary-foreground lg:flex lg:w-3/5">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-6 font-display text-5xl font-bold leading-tight">
          {BRANDING.heading}
          <br />
          <span className="underline decoration-primary-foreground/30 underline-offset-8">
            {BRANDING.brandName}
          </span>
        </h1>
        <p className="text-lg leading-relaxed opacity-90">
          {BRANDING.description}
        </p>

        {/* Security features */}
        <div className="mt-8 space-y-3">
          {BRANDING.features.map((feature) => (
            <div key={feature.title} className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-foreground/10 backdrop-blur-sm">
                {feature.icon === "shield" ? (
                  <Shield className="size-5" />
                ) : (
                  <Lock className="size-5" />
                )}
              </div>
              <div>
                <p className="font-medium">{feature.title}</p>
                <p className="text-sm opacity-70">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
    </div>
  );
}
