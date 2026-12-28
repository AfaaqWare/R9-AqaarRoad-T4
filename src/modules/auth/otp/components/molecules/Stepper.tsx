import { Fragment } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { StepperProps } from "@/modules/auth/otp/types/otp-types";

export function Stepper({ current, total = 3 }: StepperProps) {
  const steps = Array.from({ length: total }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center gap-2" aria-hidden>
      {steps.map(step => (
        <Fragment key={step}>
          <div
            className={cn(
              "grid size-7 place-items-center rounded-full transition-all duration-500",
              step <= current ? "ds-bg-primary text-white" : "ds-bg-disabled",
              step === current && "scale-110 delay-500"
            )}
          >
            {step < current && <Check className="animate-in zoom-in size-4 duration-500" />}
          </div>

          {step < total && (
            <div className="ds-bg-disabled h-0.5 w-16 sm:w-28">
              <div
                className={cn(
                  "ds-bg-secondary h-full transition-transform duration-500 ltr:origin-left rtl:origin-right",
                  current > step ? "scale-x-100" : "scale-x-0"
                )}
              />
            </div>
          )}
        </Fragment>
      ))}
    </div>
  );
}
