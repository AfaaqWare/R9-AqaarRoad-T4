
import Image from "next/image";
import { TeamMemberCardProps } from "@/modules/guest/types/types";
import { Text } from "@/shared/components/atoms/Text";
import { Title } from "@/shared/components/atoms/Title";

export default function TeamMemberCard({ name, image, jop }: TeamMemberCardProps) {
    return (
        <article className="w-[246px] max-w-full shrink-0">
            <div className="
                w-full cursor-pointer text-center
                overflow-hidden rounded-[16px]
                ds-bg-primary-300
                ds-shadow-md
                transition-all duration-500 ease-in-out
                hover:-translate-y-1
                hover:ds-shadow-lg
                "
            >
                <div className="relative h-[189px] w-full">
                    <Image
                      src={image}
                      alt={name}
                      fill
                      sizes="246px"
											className="object-cover object-center"
											loading="lazy"
                    />
                </div>

                <div className="px-[16px] py-[20px] lg:py-[28px]">
                    <Title as="h2" className="text-[16px]! ds-text-primary-brand! sm:text-[20px]!">
                        {name}
                    </Title>

                    <Text className="font-light! ds-text-secondary-brand sm:text-[18px]!">
                        {jop}
                    </Text>
                </div>

            </div>
        </article>
    );
}
