import { useTranslations } from "next-intl"
export default function PrivacyCommitmentCard() {
  const t = useTranslations("privacyPage")
  return (
    <div className="bg-[#EBEBEB66] max-w-[90%] mx-auto py-6 md:py-8 rounded-2xl ds-shadow-sm text-center m-6 mt-10">
      <div className="flex items-center justify-center gap-2 mb-3">
        <span className="w-15 h-15 text-6xl">🛡️</span>
        <h3 className="text-[22px] md:text-xl font-bold ">
          {t("commitment.title")}
        </h3>
      </div>
      
      <p className="ds-text-description font-semibold text-[18px] max-w-2xl mx-auto leading-relaxed">
          {t("commitment.description")}
      </p>
    </div>
  );
}
