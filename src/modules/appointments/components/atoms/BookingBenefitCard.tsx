import Image, { type StaticImageData } from "next/image";
import {
  BookingCalendarIconSvg,
  BookingClockIconSvg,
  BookingUsersIconSvg,
  BookingVerifyIconSvg,
} from "@/assets/icons/icons";
import { cn } from "@/lib/utils";
import type {
  BookingBenefitCardProps,
  BookingBenefitKey,
} from "@/modules/appointments/types/types";
import { Text } from "@/shared/components/atoms/Text";
import { Title } from "@/shared/components/atoms/Title";

const BENEFIT_ICONS: Record<BookingBenefitKey, StaticImageData> = {
  fastBooking: BookingCalendarIconSvg,
  flexibleTimes: BookingClockIconSvg,
  certifiedExperts: BookingUsersIconSvg,
  followUp: BookingVerifyIconSvg,
};

export function BookingBenefitCard({
  benefitKey,
  title,
  description,
  className,
}: BookingBenefitCardProps) {
  return (
    <div
      className={cn(
        "flex min-h-[202px] items-center rounded-[18px] border-[0.5px] ds-border-primary ds-bg px-6 py-8",
        className,
      )}
    >
      <div className="flex w-full items-start gap-3">
        <span className="-mt-2 flex size-[50px] shrink-0 items-center justify-center rounded-full border-[0.5px] ds-border-secondary ds-bg-comment p-[11px]">
          <Image
            src={BENEFIT_ICONS[benefitKey]}
            alt=""
            width={28}
            height={28}
            aria-hidden="true"
            className="size-7 shrink-0"
          />
        </span>

        <div className="flex flex-1 flex-col items-center gap-3 pt-1 text-center">
          <Title as="h3" size="2xs" className="text-base leading-5 font-bold ds-text-blue-dark-hover">
            {title}
          </Title>
          <Text size="sm" weight="semibold" className="text-sm leading-[19.5px] ds-text-blue-dark-hover">
            {description}
          </Text>
        </div>
      </div>
    </div>
  );
}
