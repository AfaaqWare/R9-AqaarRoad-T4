import { useTranslations } from "next-intl"
import privacyHeroImage from "@/assets/images/privacy-hero-image.jpg"
function PrivacyHeroSection (){
        const t = useTranslations("privacyPage")
    return(
        <section className="relative bg-cover bg-center py-20 px-4 overflow-hidden"
        style={{backgroundImage: `url(${privacyHeroImage.src})`}}>
            <div className="absolute inset-0 bg-black/60 z-0"/>
        <div className="flex flex-col items-center gap-6 relative">
            <h2 className="text-[18px] ds-bg-stats-gold-glass ds-text-gold-solid p-4 rounded-2xl ds-border-gold-normal border-2">{t("hero.badge")}</h2>
            <h1 className="text-white text-5xl font-bold">{t("hero.title")}</h1>
            <p className="text-white text-[20px] mt-3">{t("hero.subtitle")} </p>
            <span className="text-[20px] ds-text-gold-solid mt-5">{t("hero.lastUpdated")} </span>
        </div>
        </section>
    )
}
export default PrivacyHeroSection