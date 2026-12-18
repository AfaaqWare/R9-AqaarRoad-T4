
import { useTranslations } from "next-intl";

import TeamMemberCard from "../molecules/TeamMemberCard";
import { teamMembers } from "@/modules/guest/utils/data";
import { Text } from "@/shared/components/atoms/Text";
import { Title } from "@/shared/components/atoms/Title";

export default function OurTeam() {
    const t = useTranslations("guest.about.our-team");

    return (
        <section className="ds-bg-form w-full py-12 sm:py-16 lg:py-20">

            {/* Section Heading */}
            <div className="mb-8 flex flex-col items-center gap-3 px-4 text-center sm:mb-10 sm:gap-4">
                <Title as="h2" size="md" className="font-heading ds-text-primary">
                    {t("title")}
                </Title>

                <Text size="lg" tone="title" className="font-sans">
                    {t("description")}
                </Text>
            </div>

            {/* Team Members */}
            <div className="mx-auto flex w-full flex-wrap justify-center gap-6 px-4">
                {teamMembers.map((member) => (
                    <TeamMemberCard
                        key={member.id}
                        name={t(`members.${member.key}.name`)}
                        jop={t(`members.${member.key}.role`)}
                        image={member.image}
                    />
                ))}
            </div>

        </section>
    );
}
