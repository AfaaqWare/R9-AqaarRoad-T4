import type { UseFormRegister } from "react-hook-form";
import type { OtpFormValues } from "@/modules/auth/types/otp.types";

type OtpFieldProps = {
  register: UseFormRegister<OtpFormValues>;
  length?: number;
};

export function OtpField({ register, length = 5 }: OtpFieldProps) {
  return (
    <div dir="ltr" className="flex justify-center gap-2 sm:gap-3">
      {Array.from({ length }, (_, i) => (
        <input
          key={i}
          {...register(`code.${i}`, {
            required: true,
            pattern: /^\d$/,
            
            onChange: (e) => {
              if (e.target.value && i < length - 1) e.target.nextElementSibling?.focus();
            },
          })}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !e.currentTarget.value) {
              (e.currentTarget.previousElementSibling as HTMLElement | null)?.focus();
            }
          }}
          inputMode="numeric"
          maxLength={1}
          autoComplete={i === 0 ? "one-time-code" : "off"}
          autoFocus={i === 0}
          className="h-14 w-11 rounded-xl border ds-border text-center text-xl outline-none focus:ds-border-secondary sm:w-12"
        />
      ))}
    </div>
  );
}