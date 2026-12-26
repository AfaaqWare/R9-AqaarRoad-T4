import Image from "next/image";
import { useTranslations } from "next-intl";
import privacyHeroImage from "@/assets/images/privacy-hero-image.jpg";
import { cn } from "@/lib/utils";
import type { PrivacyHeroSectionProps } from "@/modules/guest/types/types";

function PrivacyHeroSection({
  title,
  subtitle,
  badge,
  lastUpdated,
  showBadge = true,
  showLastUpdated = true,
  className,
}: PrivacyHeroSectionProps) {
  const t = useTranslations("privacyPage");

  const resolvedTitle = title ?? t("hero.title");
  const resolvedSubtitle = subtitle ?? t("hero.subtitle");
  const resolvedBadge = badge ?? t("hero.badge");
  const resolvedLastUpdated = lastUpdated ?? t("hero.lastUpdated");

  return (
    <section
      aria-labelledby="legal-hero-heading"
      className={cn("relative overflow-hidden px-4 py-20", className)}
    >
      <Image
        src={privacyHeroImage}
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 z-0 bg-black/60" />
      <div className="relative z-10 mx-auto flex flex-col items-center gap-6 text-center">
        {showBadge && resolvedBadge && (
          <h2 className="ds-bg-stats-gold-glass ds-text-gold-solid ds-border-gold-normal rounded-2xl border-2 p-4 text-[18px]">
            {resolvedBadge}
          </h2>
        )}
        <h1 id="legal-hero-heading" className="text-5xl font-bold text-white">
          {resolvedTitle}
        </h1>
        <p className="mt-3 max-w-2xl text-[20px] text-white">
          {resolvedSubtitle}
        </p>
        {showLastUpdated && resolvedLastUpdated && (
          <span className="ds-text-gold-solid mt-5 text-[20px]">
            {resolvedLastUpdated}
          </span>
        )}
      </div>
    </section>
  );
}

export default PrivacyHeroSection;
