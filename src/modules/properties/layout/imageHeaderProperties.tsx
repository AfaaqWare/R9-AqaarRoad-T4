import Image from "next/image";
import pageAddAqarLayouts from "@/assets/images/pageAddAqarLayouts.jpg";
import { Title } from "@/shared/components/atoms/Title";
import { Text } from "@/shared/components/atoms/Text";
import { useTranslations } from "next-intl";

function ImageHeaderProperties() {
  const t = useTranslations("auth.properties");

  return (
    <section className="relative h-48 w-full overflow-hidden md:h-[300px]">
      <Image
        src={pageAddAqarLayouts}
        alt="أضف عقارك الآن"
        fill
        className="scale-x-[-1] object-cover"
      />

      {/* <div className="absolute inset-0 bg-black/45" /> */}

      <div className="relative z-10 flex h-full flex-col items-start justify-center px-6 text-center text-white md:px-16 ">
        <div className="flex h-[30px] w-[150px] items-center justify-center rounded-full ds-bg-stats-gold-normal border-1 ds-border-blue-normal mr-20">
          <Title as="h2" className="flex text-[12px] ">
            {t("badge")}
          </Title>
          <span className="inline-block h-2 w-2 rounded-full ds-bg-blue-normal mr-2"></span>
        </div>

        <div className="mt-2 flex mr-8">
          <Title as="h1" className="!ds-text-property-active text-[36px] ">
            {t("title")}
          </Title>
        </div>
        <div className="mt-2 flex w-[450px] h-[60px] mr-[-50px]">
        <Text className="!ds-text-property-active text-[18px] ">
          {t("description")}
        </Text>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-5">
          <div className="flex items-center gap-1.5">
            <Text className="!ds-text-blue-dark-hover text-[12px]">
              {t("highlights.safeTrusted")}
            </Text>
            <span className="!ds-text-green-neon rounded-[50%] ds-bg-green-soft w-[16px] " >✓</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Text className="!ds-text-blue-dark-hover text-[12px]"> 
            {t("highlights.instantPublish")}</Text>
            <span className="!ds-text-green-neon rounded-[50%] ds-bg-green-soft w-[16px]">✓</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Text className="!ds-text-blue-dark-hover text-[12px]">
                {t("highlights.freeForever")}</Text>
            <span className="!ds-text-green-neon rounded-[50%] ds-bg-green-soft w-[16px]">✓</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ImageHeaderProperties;