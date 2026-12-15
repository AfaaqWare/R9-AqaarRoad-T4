import Btn from "@/modules/guest/components/atoms/Btn";
import Heading from "@/modules/guest/components/atoms/Heading";
import { Text } from "@/shared/components/atoms/Text";
import TestimonialCard from "@/modules/guest/home/components/molecules/TestimonialCard";
import { cards } from "@/modules/guest/utils/testimonial-cards-data";

export default function TestimonialSection() {
  return (
    <section className="my-[16px] flex flex-col gap-[22px] justify-center items-center m-auto">
      <Heading className="text-[40px] leading-[48px] text-center font-bold text-[#1C2638]">
        آراء المستخدمين
      </Heading>
      <Text className="font-semibold text-center leading-[24px] text-[24px] text-[#1C2638]">
        تقييمات حقيقية من أشخاص استخدموا المنصة للبحث عن عقار
      </Text>
      <Btn className="text-center cursor-pointer text-[#1C2638] font-bold text-[18px] leading-[24px]">
        اكتب رأيك
      </Btn>
      <div className="flex flex-wrap m-[16px] items-center justify-center gap-[36px]">
        {cards.map((card) => (
          <TestimonialCard key={card.id} {...card} />
        ))}
      </div>
    </section>
  );
}
