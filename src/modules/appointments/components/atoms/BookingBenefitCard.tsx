import {
  CalendarIcon,
  CheckCircle2Icon,
  ClockIcon,
  UsersIcon,
} from "@/assets/icons/icons";
import { cn } from "@/lib/utils";
import type {
  BookingBenefitCardProps,
  BookingBenefitKey,
} from "@/modules/appointments/types/types";
import { Text } from "@/shared/components/atoms/Text";
import { Title } from "@/shared/components/atoms/Title";

const BENEFIT_ICONS: Record<BookingBenefitKey, typeof CalendarIcon> = {
  fastBooking: CalendarIcon,
  flexibleTimes: ClockIcon,
  certifiedExperts: UsersIcon,
  followUp: CheckCircle2Icon,
};

export function BookingBenefitCard({
  benefitKey,
  title,
  description,
  className,
}: BookingBenefitCardProps) {
  const Icon = BENEFIT_ICONS[benefitKey];

  return (
    <div
      className={cn(
        "flex min-h-[202px] items-center rounded-[18px] border-[0.5px] ds-border-primary ds-bg px-6 py-8",
        className,
      )}
    >
      <div className="flex w-full items-start gap-3 text-start">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full border-[0.5px] ds-border-secondary ds-bg-comment ds-text-blue-dark-hover">
          <Icon className="size-5" aria-hidden="true" strokeWidth={1.75} />
        </span>

        <div className="flex flex-1 flex-col gap-1.5 pt-0.5">
          <Title as="h3" size="2xs" className="text-base leading-5 font-bold ds-text-blue-dark-hover">
            {title}
          </Title>
          <Text size="sm" weight="semibold" className="text-sm leading-5 ds-text-blue-dark-hover">
            {description}
          </Text>
        </div>
      </div>
    </div>
  );
}
