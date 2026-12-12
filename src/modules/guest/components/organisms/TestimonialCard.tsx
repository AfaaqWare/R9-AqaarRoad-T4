import React from "react";
import Image from "next/image";
import { cards } from "../../utils/testimonial-cards-data";
import { Text } from "@/shared/components/atoms/Text";

 
export default function TestimonialCard() {
  return (
    <div className="flex flex-wrap m-[16px] items-center justify-center gap-[36px] ">
      {cards.map((card) => (
        <div
          className="card p-4 border-1 w-full md:w-1/4 border-[#B9A666] rounded-[5px]"
          key={card.id}
        >
          <div className="flex gap-[12px] items-center mb-[12px]">
            <Image
              src={card.avatar}
              alt={`Avatar ${card.id}`}
              className="rounded-full w-[32px] h-[32px]"
            />
            <div>
              <h3>{card.name}</h3>
              {[...Array(card.rating)].map((_, i) => (
                <i key={i} className="fa-solid fa-star text-[#A88B26] text-[12px] "></i>
              ))}
            </div>
          </div>
          <Text >
            {card.content}
          </Text>
        </div>
      ))}
    </div>
  );
}
