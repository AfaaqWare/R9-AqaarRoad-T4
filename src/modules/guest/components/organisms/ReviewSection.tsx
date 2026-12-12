import React from "react";
import Btn from "../atoms/Btn";
import Heading from "../atoms/Heading";
import { Text } from "@/shared/components/atoms/Text";

export default function ReviewSection() {
  return (
    <div className=" my-[16px] flex flex-col gap-[22px] justify-center items-center m-auto ">
      <Heading className="text-[40px] leading-[48px] text-center font-bold text-[#1C2638]">آراء المستخدمين</Heading>
      <Text className = 'font-semibold text-center leading-[24px] text-[24px]  text-[#1C2638] '>
        تقييمات حقيقية من أشخاص استخدموا المنصة للبحث عن عقار
      </Text>
      <Btn className="text-center cursor-pointer text-[#1C2638] font-bold text-[18px] leading-[24px]">اكتب رأيك</Btn>
    </div>
  );
}
