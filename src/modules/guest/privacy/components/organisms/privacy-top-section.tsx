
import { useTranslations } from "next-intl";

// Components
import { PrivacyContentLink } from "@/modules/guest/privacy/components/atoms/privacy-top-section";
import {
    PrivacyCommitmentCard,
    PrivacyTopSectionMolecules,
} from "@/modules/guest/privacy/components/molecules/privacy-top-section";

// Assets
import rectangle from "@/assets/images/Rectangle.png";

// Data
import { privacyTopics } from "@/modules/guest/utils/privacy-page.utils";

export default function PrivacyTopSectionOrganisms() {
    const t = useTranslations("guest.privacy");

    return (
        <>
            {/* Privacy Hero Section */}
            <div
                style={{ backgroundImage: `url(${rectangle.src})` }}
                className="
                    relative
                    flex
                    min-h-[300px]
                    w-full
                    items-center
                    justify-center
                    bg-cover
                    bg-center
                    bg-no-repeat
                    px-4
                    py-10
                "
            >
                {/* Hero Content */}
                <div className="relative z-10 w-full">
                    <PrivacyTopSectionMolecules />
                </div>
            </div>

            {/* Privacy Document Content Section */}
            <div
                className="
                    w-full
                    ds-bg
                    py-[40px] sm:py-[56px]
                "
            >
                <div
                    className="
                        mx-auto
                        w-full
                        max-w-[824px]
                        px-[16px]
                    "
                >
                    {/* Document Contents Title */}
                    <h2
                        className="
                            mb-[28px]
                            text-right
                            text-[22px] sm:text-[24px]
                            font-bold
                            ds-text-blue-dark
                            font-heading
                        "
                    >
                        {t("contents.title")}
                    </h2>

                    {/* Privacy Topics Links */}
                    <div
                        className="
                            grid
                            grid-cols-1
                            sm:grid-cols-2
                            lg:grid-cols-4
                            gap-[16px] sm:gap-[20px]
                        "
                    >
                        {privacyTopics.map((topic) => (
                            <PrivacyContentLink
                                key={topic.id}
                                href={`#${topic.id}`}
                            >
                                <p className="text-s">
                                    {t(`topics.${topic.key}`)}
                                </p>
                            </PrivacyContentLink>
                        ))}
                    </div>

                    {/* Privacy Commitment Card */}
                    <div className="mt-[70px] bg-comment rounded-xl shadow-xs sm:mt-[64px]">
                        <PrivacyCommitmentCard />
                    </div>
                </div>
            </div>
        </>
    );
}
