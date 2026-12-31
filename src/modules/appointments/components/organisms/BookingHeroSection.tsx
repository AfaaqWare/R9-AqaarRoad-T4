import Image from "next/image";
import { useTranslations } from "next-intl";
import { bookingHeroImage } from "@/assets/images/images";
import { Text } from "@/shared/components/atoms/Text";
import { Title } from "@/shared/components/atoms/Title";

// Renders the appointment booking hero matching Figma's calendar crop and navy typography.
export function BookingHeroSection() {
  const t = useTranslations("appointments.booking.hero");

  return (
    <section
      aria-labelledby="booking-hero-heading"
      className="relative flex min-h-[386px] w-full items-center overflow-hidden ds-bg-hero-placeholder px-4 py-12"
    >
      <Image
        src={bookingHeroImage}
        alt=""
        preload
        sizes="100vw"
        className="pointer-events-none absolute top-[-37.83%] left-0 h-[175.66%] w-full max-w-none"
      />
      <div aria-hidden="true" className="absolute inset-0 z-0 bg-black/10" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1240px] justify-center md:justify-start">
        <div className="flex w-full max-w-[670px] flex-col items-center gap-[26px] text-center drop-shadow-[0_4px_2px_rgba(0,0,0,0.05)]">
          <Title
            as="h1"
            id="booking-hero-heading"
            tone="default"
            className="text-[32px] leading-[40px] font-bold md:text-[40px] md:leading-[40px]"
          >
            {t("title")}
          </Title>
          <Text
            tone="title"
            weight="semibold"
            className="text-[22px] leading-[36px] md:text-[32px] md:leading-[50px]"
          >
            {t("subtitle")}
          </Text>
        </div>
      </div>
    </section>
  );
}
