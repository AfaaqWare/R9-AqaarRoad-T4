import Link from "next/link";
import { cn } from "@/lib/utils";
import { Text } from "@/shared/components/atoms/Text";
import { Title } from "@/shared/components/atoms/Title";
import { Button } from "@/shared/components/ui/button";
import type { TermsLegalCtaProps } from "@/modules/guest/types/types";

// Renders the dark navy legal inquiry CTA banner at the bottom of the Terms page.
export default function TermsLegalCta({
  title,
  subtitle,
  buttonLabel,
  className,
}: TermsLegalCtaProps) {
  return (
    <div
      className={cn(
        "ds-border-primary ds-bg-secondary mx-auto flex min-h-[261px] w-full max-w-[996px] flex-col items-center justify-center rounded-2xl border px-6 py-12 text-center sm:px-10",
        className
      )}
    >
      <div className="flex w-full max-w-[456px] flex-col items-center gap-[14px]">
        <Title as="h2" className="text-[20px] leading-[28px] font-bold sm:text-[24px]">
          <Text
            as="span"
            tone="gold"
            className="text-[20px] leading-[28px] font-bold sm:text-[24px]"
          >
            {title}
          </Text>
        </Title>

        <Text className="text-background text-[16px] leading-[24px] font-semibold sm:text-[18px]">
          {subtitle}
        </Text>
      </div>

      <Link href="/contact">
        <Button
          type="button"
          variant="ghost"
          className="ds-bg-form ds-text-secondary-brand ds-transition-fast hover:ds-bg-primary-300 hover:ds-text-secondary-brand mt-8 h-auto rounded-xl px-10 py-3.5 text-[18px] leading-[28px] font-bold sm:px-12 sm:text-[20px]"
        >
          {buttonLabel}
        </Button>
      </Link>
    </div>
  );
}
