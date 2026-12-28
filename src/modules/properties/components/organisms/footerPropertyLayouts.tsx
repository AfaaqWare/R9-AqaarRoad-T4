import { useTranslations } from "next-intl";
import { FooterPropertylayoutData } from "@/modules/properties/utils/layoutData";
import { Title } from "@/shared/components/atoms/Title";
import { Text } from "@/shared/components/atoms/Text";
import { List } from "@/shared/components/atoms/List";
import ImageFooterPropertyLayout from "@/assets/images/ImageFooterPropertyLayout.png";
import Image from "next/image";

function FooterPropertyLayouts() {
  const t = useTranslations("properties.layout");

  return (
    <section className="max-w-7xl mx-auto w-full md:p-[20px] p-5 ds-bg rounded-[16px] md:min-h-[215px] h-auto border ds-border-privacy  mt-5 ">
      <div className="mx-auto px-4 w-6/7 md:ms-10">
        <Title as="h2" className="mb-4 font-bold text-[18px] mr-0">
          {t("footerTipsTitle")}
        </Title>

        <footer className="flex flex-col md:flex-row justify-between gap-2 md:gap-2 md:me-15">
          <List
            items={FooterPropertylayoutData}
            getKey={(item) => item.id}
            className="flex flex-col md:flex-row flex-1 items-stretch  gap-2 md:gap-2 w-full"
            renderItem={(item) => (
              <li className="flex items-start gap-1 rounded-lg md:p-4 p-3 w-full md:w-100 md:flex-1">
                <Image src={item.icon}  alt="Icons"/>

                <div className="flex flex-col gap-1">
                  <Title as="h3"  size="2xs">
                    {t(`titleKey.${item.titleKey}`)}
                  </Title>
                  <Text tone="title" size="md">
                    {t(`descriptionKey.${item.descriptionKey}`)}
                  </Text>
                </div>
              </li>
            )}
          />

          <Image
            src={ImageFooterPropertyLayout}
            alt="ImageFooterPropertyLayout"
            className="w-30 h-28 shrink-0 mx-auto"
          />
        </footer>
      </div>
    </section>
  );
}

export default FooterPropertyLayouts;