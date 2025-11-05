/**
 * Password strength indicator component
 * Visual feedback for password strength
 */

import { usePasswordStrength } from "@/hooks/signup/use-password-strength";

interface PasswordStrengthIndicatorProps {
  password: string;
}

export function PasswordStrengthIndicator({
  password,
}: PasswordStrengthIndicatorProps) {
  const { strength, validation } = usePasswordStrength(password);

  const getStrengthColor = () => {
    if (strength >= 75) return "bg-success";
    if (strength >= 50) return "bg-warning";
    return "bg-destructive";
  };

  const getStrengthLabel = () => {
    if (strength >= 75) return "Strong";
    if (strength >= 50) return "Medium";
    return "Weak";
  };

  return (
    <div className="space-y-2">
      {/* Strength bar */}
      <div className="flex items-center gap-2">
        <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${getStrengthColor()}`}
            style={{ width: `${strength}%` }}
          />
        </div>
        <span className="text-xs font-medium text-muted-foreground">
          {getStrengthLabel()}
        </span>
      </div>

      {/* Requirements checklist */}
      <ul className="space-y-1 text-xs">
        <li
          className={
            validation.minLength ? "text-success" : "text-muted-foreground"
          }
        >
          {validation.minLength ? "✓" : "○"} At least 8 characters
        </li>
        <li
          className={
            validation.uppercase ? "text-success" : "text-muted-foreground"
          }
        >
          {validation.uppercase ? "✓" : "○"} One uppercase letter
        </li>
        <li
          className={
            validation.lowercase ? "text-success" : "text-muted-foreground"
          }
        >
          {validation.lowercase ? "✓" : "○"} One lowercase letter
        </li>
        <li
          className={
            validation.number ? "text-success" : "text-muted-foreground"
          }
        >
          {validation.number ? "✓" : "○"} One number
        </li>
      </ul>
    </div>
  );
}
