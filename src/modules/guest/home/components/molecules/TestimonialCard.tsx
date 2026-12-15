import Image, { type StaticImageData } from "next/image";
import Paragraph from "@/modules/guest/components/atoms/Paragraph";

interface TestimonialCardProps {
  id: number;
  avatar: StaticImageData;
  rating: number;
  name: string;
  content: string;
}

export default function TestimonialCard({
  id,
  avatar,
  rating,
  name,
  content,
}: TestimonialCardProps) {
  return (
    <div className="card p-4 border-1 border-[#B9A666] rounded-[5px]">
      <div className="flex gap-[12px] items-center mb-[12px]">
        <Image
          src={avatar}
          alt={`Avatar ${id}`}
          className="rounded-full w-[32px] h-[32px]"
        />
        <div>
          <h3>{name}</h3>
          {[...Array(rating)].map((_, i) => (
            <i
              key={i}
              className="fa-solid fa-star text-[#A88B26] text-[12px] "
            ></i>
          ))}
        </div>
      </div>
      <Paragraph>{content}</Paragraph>
    </div>
  );
}
