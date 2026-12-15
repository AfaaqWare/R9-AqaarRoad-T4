import { cn } from "@/lib/utils";
import { AuthErrorMessage } from "@/modules/auth/components/atoms/AuthErrorMessage";
import { AuthLabel } from "@/modules/auth/components/atoms/AuthLabel";
import InputForm from "@/modules/auth/components/atoms/InputForm";
import type { AuthFormFieldProps } from "@/modules/auth/types/auth.types";

export function AuthFormField({
  id,
  label,
  error,
  containerClassName,
  className,
  ...inputProps
}: AuthFormFieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", containerClassName)}>
      <AuthLabel htmlFor={id}>{label}</AuthLabel>
      <InputForm
        id={id}
        aria-invalid={Boolean(error) || undefined}
        className={cn(
          "h-11 w-full border-transparent px-4 py-0 md:h-11 md:w-full",
          error && "ds-border-error focus:ds-border-error",
          className,
        )}
        {...inputProps}
      />
      <AuthErrorMessage message={error} />
    </div>
  );
}
