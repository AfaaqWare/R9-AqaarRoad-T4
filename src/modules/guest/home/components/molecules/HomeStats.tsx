import { useTranslations } from "next-intl";
import { Text } from "@/shared/components/atoms/Text";
import { heroStats } from "../../utils/data";

export default function HomeStats() {
  const t = useTranslations("guest.home.stats");

  return (
    <section aria-label={t("title")} className="w-full py-8 sm:py-10">
      <ul className="mx-auto grid w-full max-w-5xl grid-cols-1 px-6 sm:grid-cols-3 sm:px-8">
        {heroStats.map((stat, index) => (
          <li
            key={stat.key}
            className={`flex flex-col items-center justify-center gap-2 py-5 text-center sm:py-0 ${
              index > 0
                ? "border-t border-secondary/35 sm:border-t-0 sm:border-s"
                : ""
            }`}
          >
            <Text
              as="p"
              dir="ltr"
              tone="title"
              weight="bold"
              className="font-heading text-[32px] leading-tight sm:text-[36px]"
            >
              {t(`${stat.key}.value`)}
            </Text>
            <Text
              as="p"
              tone="title"
              weight="semibold"
              className="font-heading text-[20px] leading-snug sm:text-[24px]"
            >
              {t(`${stat.key}.label`)}
            </Text>
          </li>
        ))}
      </ul>
    </section>
  );
}
