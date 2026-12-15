import { cn } from "@/lib/utils";
import type { AboutStatCardProps } from "@/modules/guest/types/types.ts";

//  About hero statistic card.
export default function AboutStatCard({
  value,
  label,
  className,
}: AboutStatCardProps) {
  return (
    <div
      className={cn(
        "flex min-h-[98px] w-full flex-col items-center justify-center rounded-[var(--radius-lg)] border border-[var(--color-bg)] bg-[var(--blue-light-hover)] p-[var(--space-lg)] text-center ds-shadow-faq-card",
        className,
      )}
    >
      <p
        dir="ltr"
        className="w-full text-[24px] leading-[30px] font-bold tracking-normal text-[var(--gold-dark-hover)] sm:text-[30px] sm:leading-[36px]"
      >
        {value}
      </p>

      <p className="w-full pt-[var(--space-xs)] text-[14px] leading-[16px] font-semibold tracking-normal text-[var(--blue-dark-hover)] sm:text-[16px]">
        {label}
      </p>
    </div>
  );
}
