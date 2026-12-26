import { useTranslations } from "next-intl";
import TermCard from "@/modules/guest/components/molecules/TermCard";
import TermsIntroNotice from "@/modules/guest/components/molecules/TermsIntroNotice";
import TermsLegalCta from "@/modules/guest/terms/components/molecules/TermsLegalCta";
import { TERMS_LIST } from "@/modules/guest/utils/data";

// Composes the Terms and Conditions notice, numbered cards, and legal CTA banner.
export default function TermsContentSection() {
  const t = useTranslations("guest.terms");

  return (
    <section aria-label={t("sectionLabel")} className="ds-bg-primary-300 w-full py-10 md:py-14">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-10 px-4 sm:px-6 md:gap-12 xl:px-0">
        {/* Intro legal notice */}
        <TermsIntroNotice text={t("introNotice")} />

        {/* Numbered terms cards */}
        <ol className="flex flex-col gap-6 md:gap-7">
          {TERMS_LIST.map(term => (
            <li key={term.key}>
              <TermCard
                number={term.number}
                title={t(`items.${term.key}.title`)}
                description={t(`items.${term.key}.description`)}
              />
            </li>
          ))}
        </ol>

        {/* Bottom legal inquiry CTA */}
        <TermsLegalCta
          title={t("legalCta.title")}
          subtitle={t("legalCta.subtitle")}
          buttonLabel={t("legalCta.buttonLabel")}
        />
      </div>
    </section>
  );
}
