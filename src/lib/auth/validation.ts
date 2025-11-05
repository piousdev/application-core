/**
 * Shared password validation utilities
 * Following NIST and OWASP password guidelines
 */

export const PASSWORD_MIN_LENGTH = 8;

/**
 * Password validation rules
 */
export const passwordRules = {
  minLength: PASSWORD_MIN_LENGTH,
  requireUppercase: true,
  requireLowercase: true,
  requireNumber: true,
  // Note: Special characters not required but recommended
} as const;

/**
 * Check if password meets minimum length requirement
 */
export function hasMinLength(password: string): boolean {
  return password.length >= PASSWORD_MIN_LENGTH;
}

/**
 * Check if password contains at least one uppercase letter
 */
export function hasUppercase(password: string): boolean {
  return /[A-Z]/.test(password);
}

/**
 * Check if password contains at least one lowercase letter
 */
export function hasLowercase(password: string): boolean {
  return /[a-z]/.test(password);
}

/**
 * Check if password contains at least one number
 */
export function hasNumber(password: string): boolean {
  return /[0-9]/.test(password);
}

/**
 * Check if password contains at least one special character
 * Note: Special characters are recommended but not required
 */
export function hasSpecialChar(password: string): boolean {
  return /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password);
}

/**
 * Validate password against all required rules
 * Returns object with individual validation results
 */
export function validatePassword(password: string) {
  return {
    minLength: hasMinLength(password),
    uppercase: hasUppercase(password),
    lowercase: hasLowercase(password),
    number: hasNumber(password),
    specialChar: hasSpecialChar(password),
  };
}

/**
 * Check if password meets all required criteria
 */
export function isPasswordValid(password: string): boolean {
  const validation = validatePassword(password);
  return (
    validation.minLength &&
    validation.uppercase &&
    validation.lowercase &&
    validation.number
  );
}

/**
 * Get password strength as a percentage (0-100)
 * Based on length and character variety
 */
export function getPasswordStrength(password: string): number {
  let strength = 0;

  // Length contribution (40%)
  if (password.length >= 8) strength += 20;
  if (password.length >= 12) strength += 10;
  if (password.length >= 16) strength += 10;

  // Character variety (60%)
  if (hasUppercase(password)) strength += 15;
  if (hasLowercase(password)) strength += 15;
  if (hasNumber(password)) strength += 15;
  if (hasSpecialChar(password)) strength += 15;

  return Math.min(strength, 100);
}

/**
 * Get password strength label
 */
export function getPasswordStrengthLabel(
  strength: number,
): "weak" | "fair" | "good" | "strong" {
  if (strength < 40) return "weak";
  if (strength < 60) return "fair";
  if (strength < 80) return "good";
  return "strong";
}
