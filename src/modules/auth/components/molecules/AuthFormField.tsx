import { cn } from "@/lib/utils";
import { AuthErrorMessage } from "@/modules/auth/components/atoms/AuthErrorMessage";
import { AuthInput } from "@/modules/auth/components/atoms/AuthInput";
import { AuthLabel } from "@/modules/auth/components/atoms/AuthLabel";
import type { AuthFormFieldProps } from "@/modules/auth/types/auth.types";

export function AuthFormField({
  id,
  label,
  error,
  containerClassName,
  ...inputProps
}: AuthFormFieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", containerClassName)}>
      <AuthLabel htmlFor={id}>{label}</AuthLabel>
      <AuthInput id={id} hasError={Boolean(error)} {...inputProps} />
      <AuthErrorMessage message={error} />
    </div>
  );
}
