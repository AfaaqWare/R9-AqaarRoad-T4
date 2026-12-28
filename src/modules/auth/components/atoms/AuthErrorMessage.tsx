import { cn } from "@/lib/utils";
import type { AuthErrorMessageProps } from "@/modules/auth/types/auth.types";

export function AuthErrorMessage({
  message,
  variant = "inline",
  className,
}: AuthErrorMessageProps) {
  if (!message) return null;

  return (
    <p
      role="alert"
      className={cn(
        variant === "banner"
          ? "rounded-lg border ds-border-error ds-bg-danger-soft px-4 py-3 text-start text-xs font-semibold ds-text-error sm:text-sm"
          : "text-start text-xs font-medium ds-text-error",
        className,
      )}
    >
      {message}
    </p>
  );
}
