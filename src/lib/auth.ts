import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@/db";
import * as schema from "@/db/schema";
import { emailTemplates, sendEmail } from "./email";
import { env } from "./env";

export const auth = betterAuth({
  appName: "Skyll Platform",
  baseURL: env.BETTER_AUTH_URL,
  secret: env.BETTER_AUTH_SECRET,

  // Database configuration with Drizzle + Neon
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
  }),

  // Email and password authentication
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    maxPasswordLength: 128,
    requireEmailVerification: true,
    autoSignIn: false, // Require email verification before auto sign-in

    // Password reset email
    sendResetPassword: async ({ user, url }) => {
      await sendEmail({
        to: user.email,
        subject: "Reset your password - Skyll Platform",
        html: emailTemplates.passwordReset(url, user.name),
      });
    },

    // Password reset token expiry: 1 hour
    resetPasswordTokenExpiresIn: 60 * 60,
  },

  // Email verification
  emailVerification: {
    sendVerificationEmail: async ({ user, url }) => {
      await sendEmail({
        to: user.email,
        subject: "Verify your email - Skyll Platform",
        html: emailTemplates.verification(url, user.name),
      });
    },

    // Send verification email on sign up
    sendOnSignUp: true,

    // Auto sign in after verification
    autoSignInAfterVerification: true,

    // Verification token expiry: 24 hours
    expiresIn: 60 * 60 * 24,
  },

  // Session management optimized for scale
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // Update session every 24 hours
    freshAge: 60 * 10, // Session is fresh for 10 minutes
  },

  // Rate limiting for security
  rateLimit: {
    enabled: true,
    window: 60, // 1 minute window
    max: 10, // Max 10 requests per window
  },

  // Account linking
  account: {
    accountLinking: {
      enabled: true,
      trustedProviders: ["google", "github"], // Can be added later
    },
  },

  // User configuration
  user: {
    // Additional user fields beyond Better Auth defaults
    additionalFields: {
      role: {
        type: "string",
        required: true,
        defaultValue: "client",
        input: false, // Don't allow users to set their own role
      },
    },
  },
});

// Type-safe session inference
export type Session = typeof auth.$Infer.Session;
export type User = typeof auth.$Infer.Session.user;
