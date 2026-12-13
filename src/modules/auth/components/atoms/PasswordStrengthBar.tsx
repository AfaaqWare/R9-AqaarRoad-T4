import { cn } from "@/lib/utils";
import type { PasswordStrengthBarProps } from "@/modules/auth/types/auth.types";

const STRENGTH_CHECKS = [
  (value: string) => value.length >= 8,
  (value: string) => /[A-Z]/.test(value),
  (value: string) => /[a-z]/.test(value),
  (value: string) => /[^A-Za-z0-9]/.test(value),
] as const;

// Evaluates password strength across the four required character criteria.
export function PasswordStrengthBar({
  password,
  label,
  className,
}: PasswordStrengthBarProps) {
  const score = STRENGTH_CHECKS.reduce(
    (total, check) => total + (check(password) ? 1 : 0),
    0,
  );

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="shrink-0 text-[11px] font-medium ds-text-primary-brand sm:text-xs">
        {label}
      </span>
      <div
        aria-hidden="true"
        className="grid flex-1 grid-cols-4 gap-2"
      >
        {STRENGTH_CHECKS.map((_, index) => {
          const isActive = index < score;
          return (
            <span
              key={index}
              className={cn(
                "h-1 rounded-full ds-transition-fast",
                isActive
                  ? score === STRENGTH_CHECKS.length
                    ? "ds-bg-primary-600"
                    : "ds-bg-primary"
                  : "ds-bg-primary-200",
              )}
            />
          );
        })}
      </div>
    </div>
  );
}
