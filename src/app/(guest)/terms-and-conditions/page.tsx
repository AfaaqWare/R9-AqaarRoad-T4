import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getPageSeo } from "@/core/seo/getPageSeo";
import PrivacyHeroSection from "@/modules/guest/components/organisms/privacyHeroSection";
import TermsContentSection from "@/modules/guest/components/organisms/TermsContentSection";

export function generateMetadata(): Promise<Metadata> {
  return getPageSeo("guest.terms");
}

// Renders the public Terms and Conditions page inside the guest route group.
export default async function TermsAndConditionsPage() {
  const t = await getTranslations("guest.terms.hero");

  return (
    <div className="ds-bg-primary-300 flex-1">
      <PrivacyHeroSection
        title={t("title")}
        subtitle={t("subtitle")}
        showBadge={false}
        showLastUpdated={false}
        className="flex min-h-[420px] items-center"
      />
      <TermsContentSection />
    </div>
  );
}
