import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getPageSeo } from "@/core/seo/getPageSeo";
import PrivacyCommitmentCard from "@/modules/guest/privacy/components/organisms/privacyCommitmentCard";
import PrivacyTablesSection from "@/modules/guest/privacy/components/organisms/privacyTablesSection";
import { PrivacyBottomSection } from "@/modules/guest/privacy/components/organisms/PrivacyBottomSection";
import { PageHeroSection } from "@/shared/components/organisms/PageHeroSection";

export function generateMetadata(): Promise<Metadata> {
  return getPageSeo("privacyPage");
}

export default async function PrivacyPage() {
  const t = await getTranslations("privacyPage.hero");

  return (
    <main className="ds-bg-primary-300 flex-1">
      <PageHeroSection
        badge={t("badge")}
        title={t("title")}
        subtitle={t("subtitle")}
        lastUpdated={t("lastUpdated")}
      />
      <PrivacyTablesSection />
      <PrivacyCommitmentCard />
      <PrivacyBottomSection />
    </main>
  );
}
