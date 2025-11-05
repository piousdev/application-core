/**
 * Auth page loading skeleton
 * Professional loading state for authentication pages
 */

import { Skeleton } from "@/components/ui/skeleton";

export function AuthPageSkeleton() {
  return (
    <div className="flex min-h-screen">
      {/* Left side - Form skeleton */}
      <div className="flex w-full flex-col justify-center px-8 py-12 lg:w-2/5 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          {/* Logo skeleton */}
          <div className="mb-8">
            <Skeleton className="h-9 w-16" />
          </div>

          {/* Heading skeleton */}
          <div className="mb-6 space-y-2">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-5 w-full" />
          </div>

          {/* Form fields skeleton */}
          <div className="space-y-4">
            {/* Field 1 */}
            <div className="space-y-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-10 w-full" />
            </div>

            {/* Field 2 */}
            <div className="space-y-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-10 w-full" />
            </div>

            {/* Submit button skeleton */}
            <Skeleton className="h-10 w-full" />
          </div>

          {/* Footer links skeleton */}
          <div className="mt-6 space-y-2">
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-4 w-56" />
          </div>
        </div>
      </div>

      {/* Right side - Branding skeleton (hidden on mobile) */}
      <div className="relative hidden w-3/5 lg:block">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5" />
        <div className="relative flex h-full flex-col justify-center px-16">
          <div className="space-y-6">
            <Skeleton className="h-10 w-48" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-3/4" />

            <div className="mt-12 space-y-4">
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-20 w-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
