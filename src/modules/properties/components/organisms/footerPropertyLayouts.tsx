import { useTranslations } from "next-intl";
import { FooterPropertylayoutData } from "@/modules/properties/utils/layoutData";
import { Title } from "@/shared/components/atoms/Title";
import { Text } from "@/shared/components/atoms/Text";
import { Icon } from "@/shared/components/atoms/Icon";
import { List } from "@/shared/components/atoms/List";
import ImageFooterPropertyLayout from "@/assets/images/ImageFooterPropertyLayout.png";
import Image from "next/image";

function FooterPropertyLayouts() {
  const t = useTranslations("auth.properties");

  return (
    <section className="md:w-[90%] w-full py-6 ds-bg rounded-[16px] md:h-[215px] h-auto border ds-border-privacy md:ms-20 mt-5 ">
      <div className="mx-auto px-4 w-[85%]">
        <Title as="h2" className="mb-4 font-bold text-[18px] mr-0">
          {t("footerTipsTitle")}
        </Title>

        <footer className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-2">
          <List
            items={FooterPropertylayoutData}
            getKey={(item) => item.id}
            className="flex flex-col md:flex-row flex-1 items-stretch md:items-center gap-4 md:gap-2 w-full"
            renderItem={(item) => (
              <li className="flex items-start gap-3 rounded-lg border md:p-4 p-3 w-full md:w-auto md:flex-1">
                <Icon icon={item.icon} tone="gold" />

                <div className="flex flex-col gap-1">
                  <Title as="h3" className="text-[18px]">
                    {t(`titleKey.${item.titleKey}`)}
                  </Title>
                  <Text tone="title" className="text-[15px]">
                    {t(`descriptionKey.${item.descriptionKey}`)}
                  </Text>
                </div>
              </li>
            )}
          />

          <Image
            src={ImageFooterPropertyLayout}
            alt="ImageFooterPropertyLayout"
            className="w-[120px] h-[114px] shrink-0"
          />
        </footer>
      </div>
    </section>
  );
}

export default FooterPropertyLayouts;