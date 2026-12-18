import Btn from "@/modules/guest/components/atoms/Btn";
import Heading from "@/modules/guest/components/atoms/Heading";
import { Text } from "@/shared/components/atoms/Text";
import TestimonialCard from "@/modules/guest/home/components/molecules/TestimonialCard";
import { cards } from "@/modules/guest/utils/testimonial-cards-data";
import { useTranslations } from "next-intl";
import Paragraph from "@/modules/guest/components/atoms/Paragraph";

export default function TestimonialSection() {
  const t = useTranslations("guest.home.testimonials");

  return (
    <section className="my-[16px] flex flex-col gap-[22px] justify-center items-center m-auto">
      <Heading className="text-[40px] leading-[48px] text-center font-bold text-[#1C2638]">
        {t("title")}
      </Heading>
      <Paragraph className="font-semibold text-center leading-[24px] text-[24px] text-[#1C2638]">
        {t("description")}
      </Paragraph>
      <Btn className="text-center cursor-pointer text-[#1C2638] font-bold text-[18px] leading-[24px]">
        {t("writeReview")}
      </Btn>
      <div className="flex flex-wrap m-[16px] items-center justify-center gap-[36px]">
        {cards.map((card) => (
          <TestimonialCard
            key={card.id}
            {...card}
            name={t(`cards.${card.translationKey}.name`)}
            content={t(`cards.${card.translationKey}.content`)}
          />
        ))}
      </div>
    </section>
  );
}
