import Image from "next/image";
import { useTranslations } from "next-intl";
import { heroAbout } from "@/assets/images/images";
import AboutStatCard from "@/modules/guest/about/components/molecules/AboutStatCard";
import { ABOUT_HERO_STATS } from "@/shared/utils/data";

//About Us hero banner and statistics strip.
export default function AboutHeroSection() {
  const t = useTranslations("guest.about.hero");

  return (
    <section aria-labelledby="about-hero-heading" className="w-full pb-14 md:pb-16">
      {/* Hero banner */}
      <div className="relative min-h-[340px] w-full overflow-hidden md:h-[368px]">
        <Image
          src={heroAbout}
          alt=""
          fill
          preload
          placeholder="blur"
          sizes="100vw"
          className="object-cover object-[center_60%]"
        />

        <div aria-hidden="true" className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 mx-auto flex min-h-[340px] w-full max-w-[1280px] items-center justify-center px-6 pt-10 pb-16 md:h-full md:justify-start md:px-12 md:pt-8 lg:px-16">
          <div className="flex w-full max-w-[533px] flex-col items-center gap-[22px] text-center text-[var(--blue-light-hover)]">
            <h1
              id="about-hero-heading"
              className="text-[28px] leading-[42px] font-bold tracking-normal sm:text-[34px] sm:leading-[50px] md:text-[40px] md:leading-[60px]"
            >
              {t("titleLine1")}
              <br />
              {t("titleLine2")}
            </h1>

            <p className="text-[16px] leading-[26px] font-bold tracking-normal sm:text-[18px] sm:leading-[28px] md:text-[22px] md:leading-[30px]">
              {t("subtitleLine1")} <br className="hidden md:inline" />
              {t("subtitleLine2")}
            </p>
          </div>
        </div>
      </div>

      {/* statistics cards */}
      <div className="relative z-20 mx-auto -mt-10 w-full max-w-[914px] px-4 md:-mt-[49px] lg:max-w-[882px] lg:px-0">
        <ul className="grid grid-cols-2 gap-4 sm:gap-[22px] lg:grid-cols-4">
          {ABOUT_HERO_STATS.map(stat => (
            <li key={stat.key}>
              <AboutStatCard value={stat.value} label={t(`stats.${stat.key}`)} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
