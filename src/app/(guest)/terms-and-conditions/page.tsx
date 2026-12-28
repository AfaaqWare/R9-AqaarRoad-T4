import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getPageSeo } from "@/core/seo/getPageSeo";
import TermsContentSection from "@/modules/guest/terms/components/organisms/TermsContentSection";
import { PageHeroSection } from "@/shared/components/organisms/PageHeroSection";

export function generateMetadata(): Promise<Metadata> {
  return getPageSeo("guest.terms");
}

// Renders the public Terms and Conditions page inside the guest route group.
export default async function TermsAndConditionsPage() {
  const t = await getTranslations("guest.terms.hero");

  return (
    <div className="ds-bg-primary-300 flex-1">
      <PageHeroSection
        title={t("title")}
        subtitle={t("subtitle")}
        className="flex min-h-[420px] items-center"
      />
      <TermsContentSection />
    </div>
  );
}
