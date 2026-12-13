import { cn } from "@/lib/utils";
import type { AuthInputProps } from "@/modules/auth/types/auth.types";

export function AuthInput({
  className,
  hasError = false,
  ...props
}: AuthInputProps) {
  return (
    <input
      aria-invalid={hasError || undefined}
      className={cn(
        "h-11 w-full rounded-lg border border-transparent ds-bg-form px-4 text-sm ds-text-primary outline-none ds-transition-fast placeholder:ds-text-disabled focus:ds-border-focus disabled:cursor-not-allowed disabled:opacity-50",
        hasError && "ds-border-error focus:ds-border-error",
        className,
      )}
      {...props}
    />
  );
}
