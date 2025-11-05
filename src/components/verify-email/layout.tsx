/**
 * Verify email layout component
 * Provides consistent layout wrapper for all verification states
 */

import Link from "next/link";
import type React from "react";

interface VerifyEmailLayoutProps {
  children: React.ReactNode;
}

export function VerifyEmailLayout({ children }: VerifyEmailLayoutProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/">
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground transition-colors hover:text-primary">
              Skyll
            </h2>
          </Link>
        </div>
        {children}
      </div>
    </div>
  );
}
