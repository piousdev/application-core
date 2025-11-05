# Frontend Architecture

## Overview

This document describes the frontend architecture patterns used in the Skyll Client Portal application, focusing on the Single Responsibility Principle (SRP) and Separation of Concerns (SOC) implementation across authentication features.

## Core Principles

### 1. Single Responsibility Principle (SRP)

Every module, component, and file has **one and only one reason to change**.

**Implementation:**
- One component per file
- One hook per file
- One schema per file
- Dedicated constants files

### 2. Separation of Concerns (SOC)

Different aspects of functionality are separated into distinct modules.

**Layer Separation:**
- **Presentation Layer**: UI components (pure React)
- **Business Logic Layer**: Custom hooks
- **Data Layer**: Schemas and validation (Zod)
- **Configuration Layer**: Constants and metadata

### 3. Colocation

Related files are grouped together by feature, not by type.

```
src/
├── app/auth/login/
│   └── page.tsx (10-22 lines - pure orchestration)
├── components/login/
│   ├── form.tsx (main component)
│   ├── login-fields.tsx
│   ├── branding.tsx
│   ├── privacy-links.tsx
│   └── security-notice.tsx
├── hooks/login/
│   └── use-login.ts (business logic)
└── lib/login/
    ├── schema.ts (Zod validation)
    └── constants.ts (metadata, UI text, routes)
```

## Architecture Patterns

### Pattern 1: Page Components (Server Components)

**Purpose**: Metadata and layout orchestration only

**Rules:**
- ALWAYS server components (never `"use client"`)
- Maximum 25 lines of code
- Export metadata
- Delegate to a single client component

**Example:**
```typescript
// src/app/auth/login/page.tsx
import { LoginForm } from "@/components/login/form";
import { LOGIN_METADATA } from "@/lib/login/constants";

export const metadata = LOGIN_METADATA;

export default function LoginPage() {
  return <LoginForm />;
}
```

**Files:**
- `src/app/auth/login/page.tsx` (22 lines)
- `src/app/auth/signup/page.tsx` (19 lines)
- `src/app/auth/verify-email/page.tsx` (12 lines)
- `src/app/auth/reset-password/page.tsx` (12 lines)
- `src/app/auth/reset-password/confirm/page.tsx` (12 lines)
- `src/app/auth/accept-invitation/page.tsx` (13 lines)

### Pattern 2: Custom Hooks (Business Logic)

**Purpose**: Encapsulate business logic, API calls, and state management

**Rules:**
- All hooks use `"use client"` directive
- All returned functions MUST be wrapped with `useCallback`
- NEVER expose state setters (`setLoading`, `setError`)
- Expose behavior (functions), not state setters (Tell, Don't Ask principle)
- Include TypeScript interface for return type

**Example:**
```typescript
// src/hooks/login/use-login.ts
"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { mapAuthError } from "@/lib/auth/error-handler";
import { ROUTES, TOAST_MESSAGES } from "@/lib/login/constants";
import type { LoginFormValues } from "@/lib/login/schema";

interface UseLoginReturn {
  isLoading: boolean;
  handleSubmit: (values: LoginFormValues) => Promise<void>;
}

export function useLogin(): UseLoginReturn {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = useCallback(
    async (values: LoginFormValues): Promise<void> => {
      setIsLoading(true);

      try {
        const { data, error } = await authClient.signIn.email({
          email: values.email,
          password: values.password,
          rememberMe: values.rememberMe,
        });

        if (error) {
          const message = mapAuthError(error);
          toast.error(message);
          return;
        }

        if (data) {
          toast.success(TOAST_MESSAGES.success);
          router.push(ROUTES.dashboard);
        }
      } catch (error) {
        toast.error(TOAST_MESSAGES.genericError);
        console.error("Login error:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [router],
  );

  return {
    isLoading,
    handleSubmit,
  };
}
```

**Files:**
- `src/hooks/login/use-login.ts`
- `src/hooks/signup/use-signup.ts`
- `src/hooks/signup/use-invitation-validation.ts`
- `src/hooks/signup/use-password-strength.ts`
- `src/hooks/verify-email/use-email-verification.ts`
- `src/hooks/reset-password/use-reset-password.ts`
- `src/hooks/reset-password-confirm/use-confirm-reset.ts`
- `src/hooks/accept-invitation/use-invitation-validation.ts`

### Pattern 3: Schemas (Validation)

**Purpose**: Define data validation and TypeScript types

**Rules:**
- Use Zod for schema definition
- Export schema and inferred TypeScript type
- Include descriptive error messages
- Colocate with feature

**Example:**
```typescript
// src/lib/login/schema.ts
import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
  rememberMe: z.boolean().default(false),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
```

**Files:**
- `src/lib/login/schema.ts`
- `src/lib/signup/schema.ts`
- `src/lib/reset-password/schema.ts`
- `src/lib/reset-password-confirm/schema.ts`

### Pattern 4: Constants (Configuration)

**Purpose**: Centralize static values, metadata, and UI text

**Rules:**
- Group related constants together
- Use `as const` for type safety
- Export typed metadata for Next.js
- DRY: Reuse common constants from `@/lib/auth/constants`

**Example:**
```typescript
// src/lib/login/constants.ts
import type { Metadata } from "next";
import {
  COMMON_METADATA,
  COMMON_ROUTES,
  COMMON_TOAST_MESSAGES,
} from "@/lib/auth/constants";

export const LOGIN_METADATA: Metadata = {
  title: "Sign In | Skyll Client Portal",
  description: "Access your Skyll client portal...",
  ...COMMON_METADATA, // Includes robots: "noindex, nofollow"
};

export const UI_TEXT = {
  heading: "Sign In",
  subheading: "Welcome back!",
  // ... more UI text
} as const;

export const TOAST_MESSAGES = {
  success: "Welcome back!",
  ...COMMON_TOAST_MESSAGES, // Includes genericError
} as const;

export const ROUTES = {
  dashboard: COMMON_ROUTES.dashboard,
  resetPassword: "/auth/reset-password",
  terms: COMMON_ROUTES.terms,
  privacy: COMMON_ROUTES.privacy,
} as const;
```

**Common Constants** (`src/lib/auth/constants.ts`):
```typescript
export const COMMON_TOAST_MESSAGES = {
  genericError: "An unexpected error occurred. Please try again.",
} as const;

export const COMMON_ROUTES = {
  login: "/auth/login",
  dashboard: "/dashboard",
  terms: "/terms",
  privacy: "/privacy",
} as const;

export const COMMON_METADATA = {
  robots: "noindex, nofollow" as const,
} as const;
```

**Files:**
- `src/lib/auth/constants.ts` (common constants)
- `src/lib/login/constants.ts`
- `src/lib/signup/constants.ts`
- `src/lib/verify-email/constants.ts`
- `src/lib/reset-password/constants.ts`
- `src/lib/reset-password-confirm/constants.ts`
- `src/lib/accept-invitation/constants.ts`

### Pattern 5: UI Components (Presentation)

**Purpose**: Pure presentational React components

**Rules:**
- Use `"use client"` when interactivity needed
- Receive data and callbacks via props
- NO business logic (delegate to hooks)
- Use TypeScript interfaces for props
- Integrate with React Hook Form for forms

**Example:**
```typescript
// src/components/login/form.tsx
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { useLogin } from "@/hooks/login/use-login";
import { loginSchema, type LoginFormValues } from "@/lib/login/schema";
import { UI_TEXT } from "@/lib/login/constants";
// ... UI imports

export function LoginForm() {
  const searchParams = useSearchParams();
  const inviteToken = searchParams.get("token");

  const { isLoading, handleSubmit } = useLogin();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  return (
    <div className="...">
      {/* Pure JSX - no business logic */}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <LoginFields form={form} />
          <Button type="submit" disabled={isLoading}>
            {isLoading ? UI_TEXT.submittingButton : UI_TEXT.submitButton}
          </Button>
        </form>
      </Form>
      <PrivacyLinks />
      <SecurityNotice />
    </div>
  );
}
```

**Component Composition:**
- Break down large components into smaller, focused ones
- Each component file contains ONE component
- Name files with kebab-case: `login-fields.tsx`, `privacy-links.tsx`

**Files (per feature):**
- `src/components/login/form.tsx` (main orchestrator)
- `src/components/login/login-fields.tsx` (form fields)
- `src/components/login/branding.tsx` (right panel)
- `src/components/login/privacy-links.tsx` (footer links)
- `src/components/login/security-notice.tsx` (security badge)
- `src/components/login/invitation-notice.tsx` (invitation info)

## Shared Utilities

### Authentication Utilities (`src/lib/auth/`)

**Purpose**: Reusable authentication utilities across all features

**Modules:**
- `validation.ts` - Password validation helpers
- `error-handler.ts` - Error message mapping utilities
- `types.ts` - Common TypeScript type definitions
- `constants.ts` - Global auth constants (common values)
- `index.ts` - Barrel export for clean imports

**Usage:**
```typescript
import { COMMON_ROUTES, COMMON_TOAST_MESSAGES } from "@/lib/auth/constants";
import { mapAuthError } from "@/lib/auth/error-handler";
import { validatePasswordStrength } from "@/lib/auth/validation";
```

### Shared Hooks (`src/hooks/`)

**Global Hooks:**
- `use-auth-redirect.ts` - Post-auth navigation logic
- `use-form-state.ts` - Common form patterns
- `use-mobile.ts` - Mobile detection hook

## File Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Page components | `page.tsx` | `src/app/auth/login/page.tsx` |
| UI components | `kebab-case.tsx` | `login-fields.tsx` |
| Hooks | `use-kebab-case.ts` | `use-login.ts` |
| Schemas | `kebab-case.schema.ts` | `login.schema.ts` |
| Constants | `kebab-case.constants.ts` | `login.constants.ts` |
| Types | `kebab-case.types.ts` | `login.types.ts` |

## Import Path Aliases

Use `@/` alias for absolute imports:

```typescript
import { Button } from "@/components/ui/button";
import { useLogin } from "@/hooks/login/use-login";
import { loginSchema } from "@/lib/login/schema";
import { COMMON_ROUTES } from "@/lib/auth/constants";
```

## Benefits of This Architecture

### 1. Maintainability
- Easy to locate code (colocation by feature)
- Clear separation of concerns
- Small, focused files (avg 60-150 lines)

### 2. Testability
- Isolated business logic in hooks (easy to unit test)
- Pure components (easy to test with React Testing Library)
- Validation schemas (easy to test with Zod)

### 3. Reusability
- Common utilities in `@/lib/auth`
- DRY principle enforced (common constants)
- Hook patterns reusable across features

### 4. Scalability
- Easy to add new auth features (follow established pattern)
- Consistent structure reduces cognitive load
- Clear boundaries between layers

### 5. Type Safety
- Zod schemas generate TypeScript types
- Explicit interfaces for hook returns
- Type-safe constants with `as const`

### 6. Performance
- Server components for static pages (better SEO)
- Client components only where needed
- React Hook Form with Zod (minimal re-renders)
- useCallback for function memoization

## Adding New Features

To add a new auth feature (e.g., two-factor authentication):

1. **Create page component** (`src/app/auth/two-factor/page.tsx`)
   ```typescript
   import { TwoFactorForm } from "@/components/two-factor/form";
   import { TWO_FACTOR_METADATA } from "@/lib/two-factor/constants";

   export const metadata = TWO_FACTOR_METADATA;

   export default function TwoFactorPage() {
     return <TwoFactorForm />;
   }
   ```

2. **Create schema** (`src/lib/two-factor/schema.ts`)
   ```typescript
   import { z } from "zod";

   export const twoFactorSchema = z.object({
     code: z.string().length(6, "Code must be 6 digits"),
   });

   export type TwoFactorFormValues = z.infer<typeof twoFactorSchema>;
   ```

3. **Create constants** (`src/lib/two-factor/constants.ts`)
   ```typescript
   import type { Metadata } from "next";
   import { COMMON_METADATA, COMMON_TOAST_MESSAGES } from "@/lib/auth/constants";

   export const TWO_FACTOR_METADATA: Metadata = {
     title: "Two-Factor Authentication | Skyll",
     ...COMMON_METADATA,
   };

   export const UI_TEXT = {
     heading: "Enter Verification Code",
     // ...
   } as const;

   export const TOAST_MESSAGES = {
     success: "Verification successful!",
     ...COMMON_TOAST_MESSAGES,
   } as const;
   ```

4. **Create hook** (`src/hooks/two-factor/use-two-factor.ts`)
   ```typescript
   "use client";

   import { useCallback, useState } from "react";
   import type { TwoFactorFormValues } from "@/lib/two-factor/schema";

   export function useTwoFactor() {
     const [isLoading, setIsLoading] = useState(false);

     const handleSubmit = useCallback(async (values: TwoFactorFormValues) => {
       // Business logic here
     }, []);

     return { isLoading, handleSubmit };
   }
   ```

5. **Create components** (`src/components/two-factor/`)
   - `form.tsx` (main component)
   - `code-input.tsx` (6-digit input)
   - `resend-button.tsx` (resend code)

## Migration from Legacy Code

Before refactoring (typical legacy auth page):
- 200-450 lines in single file
- Business logic mixed with UI
- Duplicated constants across pages
- Hard to test and maintain

After refactoring (current architecture):
- **Page**: 10-22 lines (orchestration only)
- **Hook**: 60-70 lines (business logic)
- **Schema**: 15-30 lines (validation)
- **Constants**: 70-120 lines (configuration)
- **Components**: 30-100 lines each (4-6 components per feature)

**Result**: More files, but each file is smaller, more focused, and easier to understand.

## Related Documentation

- [AUTH_UI_IMPLEMENTATION.md](./AUTH_UI_IMPLEMENTATION.md) - Authentication UI details
- [GDPR_COMPLIANCE.md](./GDPR_COMPLIANCE.md) - GDPR compliance implementation

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript 5 (strict mode)
- **UI Library**: React 19.2
- **Form Management**: React Hook Form
- **Validation**: Zod
- **Styling**: Tailwind CSS + shadcn/ui
- **Authentication**: Better Auth
- **Linting**: Biome

---

**Last Updated**: 2025-11-05
**Version**: 1.0.0
**Maintainer**: Skyll Engineering Team
