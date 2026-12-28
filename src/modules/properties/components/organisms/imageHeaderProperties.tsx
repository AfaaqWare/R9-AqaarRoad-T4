import Image from "next/image";
import pageAddAqarLayouts from "@/assets/images/pageAddAqarLayouts.jpg";
import { Title } from "@/shared/components/atoms/Title";
import { Text } from "@/shared/components/atoms/Text";
import { useTranslations } from "next-intl";

const HIGHLIGHT_KEYS = ["safeTrusted", "instantPublish", "freeForever"] as const;

function ImageHeaderProperties() {
  const t = useTranslations("properties.layout");

  return (
    <section className="relative w-full overflow-hidden min-h-56 md:min-h-[300px]">
      <Image
        src={pageAddAqarLayouts}
        alt=""
        fill
        priority
        sizes="100vw"
        className="scale-x-[-1] object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 mx-auto flex h-full min-h-56 max-w-7xl flex-col items-start justify-center gap-3 px-5 py-8 md:min-h-[300px] md:px-16 md:py-12">
        <div className="inline-flex items-center gap-2 rounded-full border ds-border-blue-normal ds-bg-stats-gold-normal px-3 py-1">
          <Text as="span" size="sm" tone="title" weight="semibold">
            {t("badge")}
          </Text>
          <span aria-hidden="true" className="size-2 shrink-0 rounded-full ds-bg-blue-normal" />
        </div>

        <Title as="h1" size="md" className="!ds-text-property-active">
          {t("title")}
        </Title>

        <Text size="md" className="max-w-md !ds-text-property-active">
          {t("description")}
        </Text>

        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {HIGHLIGHT_KEYS.map((key) => (
            <li key={key} className="flex items-center gap-1.5">
              <Text as="span" size="xs" className="!ds-text-property-active">
                {t(`highlights.${key}`)}
              </Text>
              <span
                aria-hidden="true"
                className="flex size-4 shrink-0 items-center justify-center rounded-full ds-bg-green-soft text-[10px] !ds-text-green-neon"
              >
                ✓
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default ImageHeaderProperties;
