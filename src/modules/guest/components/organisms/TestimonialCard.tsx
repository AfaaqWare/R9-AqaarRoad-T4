import React from "react";
import Paragraph from "../atoms/Paragraph";
import Image from "next/image";
import { cards } from "../../utils/testimonial-cards-data";

 
export default function TestimonialCard() {
  return (
    <div className="flex flex-col md:flex-row m-[16px] items-center justify-center gap-[36px] ">
      {cards.map((card) => (
        <div
          className="card p-4 border-1 border-[#B9A666] rounded-[5px]"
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
          <Paragraph>{card.content}</Paragraph>
        </div>
      ))}
    </div>
  );
}
