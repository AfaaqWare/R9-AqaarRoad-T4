import { useTranslations } from "next-intl";
import { BookingBenefitCard } from "@/modules/appointments/components/atoms/BookingBenefitCard";
import { BOOKING_BENEFITS } from "@/modules/appointments/utils/data";

export function BookingBenefitsStrip() {
  const t = useTranslations("appointments.booking.benefits");

  return (
    <section className="flex min-h-[440px] w-full items-center ds-bg-surface-light py-16 md:py-20">
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4 xl:px-0">
        {BOOKING_BENEFITS.map((benefit) => (
          <BookingBenefitCard
            key={benefit.key}
            benefitKey={benefit.key}
            title={t(`${benefit.key}.title`)}
            description={t(`${benefit.key}.description`)}
          />
        ))}
      </div>
    </section>
  );
}
