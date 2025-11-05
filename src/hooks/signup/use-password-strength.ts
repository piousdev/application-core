/**
 * Password strength hook
 * Calculates password strength and validation state
 */

"use client";

import { useMemo } from "react";
import { getPasswordStrength, validatePassword } from "@/lib/auth/validation";

interface PasswordStrengthResult {
  strength: number;
  isValid: boolean;
  validation: {
    minLength: boolean;
    uppercase: boolean;
    lowercase: boolean;
    number: boolean;
  };
}

/**
 * Hook for password strength calculation
 * Uses shared auth validation utilities
 */
export function usePasswordStrength(password: string): PasswordStrengthResult {
  return useMemo(() => {
    const validation = validatePassword(password);
    const strength = getPasswordStrength(password);
    const isValid =
      validation.minLength &&
      validation.uppercase &&
      validation.lowercase &&
      validation.number;

    return {
      strength,
      isValid,
      validation,
    };
  }, [password]);
}
