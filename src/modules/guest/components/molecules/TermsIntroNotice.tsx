import { cn } from "@/lib/utils";
import { Text } from "@/shared/components/atoms/Text";
import type { TermsIntroNoticeProps } from "@/modules/guest/types/types";

// Renders the legal agreement notice box with a gold start-side accent bar.
export default function TermsIntroNotice({ text, className }: TermsIntroNoticeProps) {
  return (
    <div
      className={cn(
        "ds-bg-form mx-auto flex w-full max-w-[969px] items-stretch overflow-hidden rounded-lg md:min-h-[188px]",
        className
      )}
    >
      <span aria-hidden="true" className="ds-bg-primary w-2 shrink-0 rounded-s-xl" />
      <div className="flex flex-1 items-center p-5 sm:p-6">
        <Text className="text-secondary ds-text-secondary-brand text-start text-[18px] leading-[34px] font-semibold sm:text-[20px] sm:leading-[38px] lg:text-[22px] lg:leading-[40px]">
          {text}
        </Text>
      </div>
    </div>
  );
}
