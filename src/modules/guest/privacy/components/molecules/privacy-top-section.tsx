
import { useTranslations } from "next-intl";
import { ShieldCheck } from "lucide-react";

import { PrivacyTopSectionAtoms } from "@/modules/guest/privacy/components/atoms/privacy-top-section";

// Privacy Hero Content
export function PrivacyTopSectionMolecules() {
    const t = useTranslations("guest.privacy.hero");

    return (
        <div className="flex flex-col justify-center absloute items-center">

            <PrivacyTopSectionAtoms>
                {t("badge")}
            </PrivacyTopSectionAtoms>

            <div className="title text-center">
                <h1 className="font-bold text-4xl py-4 ds-text-panel">
                    {t("title")}
                </h1>

                <p className="ds-text-panel font-bold">
                    {t("description")}
                </p>

                <p className="ds-text-gold-dark py-8">
                    {t("lastUpdated")}
                </p>
            </div>

        </div>
    );
}

// Privacy Commitment Card
export function PrivacyCommitmentCard() {
    const t = useTranslations("guest.privacy.commitment");

    return (
        <div
            className="
                flex flex-col items-center
                gap-[16px]
                rounded-[12px]
                 bg-comment
                px-[24px] py-[32px]
                text-center
            "
        >
            <div className="flex items-center justify-center gap-[12px]">
                <ShieldCheck
                    size={24}
                    className="ds-text-gold-dark"
                />

                <h3
                    className="
                        text-[18px] font-bold
                        ds-text-blue-dark
                        font-heading
                    "
                >
                    {t("title")}
                </h3>
            </div>

            <p
                className="
                    max-w-[600px]
                    text-[14px]
                    leading-[1.8]
                    ds-text-secondary
                    font-sans
                "
            >
                {t("description")}
            </p>
        </div>
    );
}
