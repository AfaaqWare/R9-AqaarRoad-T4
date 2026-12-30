import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

const STEPS = ["type", "details", "media", "contact"] as const;

export function PropertyStepper({ current }: { current: number }) {
 const t = useTranslations("addProperty.stepper");

  return (
    <ol className="grid grid-cols-4">
      {STEPS.map((key, i) => {
        const step = i + 1;
        return (
          <li key={key} className="relative flex flex-col items-center gap-4">
            <span
              className={cn(
                "grid size-12 place-items-center rounded-lg border ds-border-secondary font-bold",
                step <= current ? "ds-bg-secondary ds-text-primary-brand" : "ds-bg ds-text-primary",
              )}
            >
              {step < current ? <Check className="size-5 ds-text-success" /> : step}
            </span>

            {step < STEPS.length && (
              <span
                aria-hidden
                className="absolute top-6 h-px w-[calc(100%-4rem)] start-[calc(50%+2rem)] ds-bg-secondary"
              />
            )}

            <span
              className={cn(
                "text-center text-sm font-bold sm:text-base",
                step === current ? "ds-text-primary" : "ds-text-disabled",
              )}
            >
              {t(key)}
            </span>
          </li>
        );
      })}
    </ol>
  );
}