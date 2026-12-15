import { cn } from "@/lib/utils";
import { Text } from "@/shared/components/atoms/Text";
import { Title } from "@/shared/components/atoms/Title";
import type { TermCardProps } from "@/modules/guest/types/types";

// Renders a single numbered Terms and Conditions card.
export default function TermCard({ number, title, description, className }: TermCardProps) {
  return (
    <article
      className={cn(
        "ds-border-primary ds-bg w-full rounded-xl border-[0.5px] p-6 sm:p-8 lg:min-h-[265px]",
        className
      )}
    >
      <div className="flex items-start gap-4 sm:gap-5">
        <Text
          as="span"
          tone="gold"
          className="shrink-0 text-[28px] leading-[36px] font-bold sm:text-[36px]"
        >
          {number}
        </Text>

        <div className="flex flex-1 flex-col gap-3 text-start">
          <Title
            as="h2"
            className="text-secondary ds-text-secondary-brand text-[20px] leading-[28px] font-bold sm:text-[24px]"
          >
            {title}
          </Title>

          <Text className="max-w-[930px] text-[16px] leading-[30px] font-medium sm:text-[20px] sm:leading-[36px] lg:text-[24px] lg:leading-[40px]">
            {description}
          </Text>
        </div>
      </div>
    </article>
  );
}
