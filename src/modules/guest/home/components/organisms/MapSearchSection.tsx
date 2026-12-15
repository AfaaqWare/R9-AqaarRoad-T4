import NextImage from "next/image"
import { getTranslations } from "next-intl/server"
import { SectionHeader } from "@/shared/components/molecules/SectionHeader"
import { mapPins } from "@/assets/images/images"
import { MapFeatureItem } from "@/modules/guest/home/components/molecules/MapFeatureItem"
import { MapPreviewDialog } from "@/modules/guest/home/components/molecules/MapPreviewDialog"
import { FEATURES } from "@/shared/utils/data"

const TITLE_ID = "map-section-title"

async function MapSearchSection() {
  const t = await getTranslations("guest.home.mapSection")

  return (
    <section aria-labelledby={TITLE_ID} className="bg-background">
      <div className="mx-auto grid max-w-(--container-width) items-center gap-(--space-3xl) px-4 py-12 lg:grid-cols-2">
        <div className="flex flex-col gap-(--space-xl)">
          <SectionHeader
            badge={t("badge")}
            title={t("title")}
            titleId={TITLE_ID}
            description={t("description")}
          />

          <ul className="flex flex-col gap-(--space-lg)">
            {FEATURES.map(({ key, icon }) => (
              <MapFeatureItem
                key={key}
                icon={icon}
                title={t(`features.${key}.title`)}
                description={t(`features.${key}.description`)}
              />
            ))}
          </ul>

          <div>
            <MapPreviewDialog
              triggerLabel={t("cta")}
              title={t("dialogTitle")}
              imageAlt={t("mapAlt")}
              closeLabel={t("close")}
            />
          </div>
        </div>

        <NextImage
          src={mapPins}
          alt=""
          sizes="(min-width: 1024px) 602px, 100vw"
          className="aspect-602/369 h-auto w-full rounded-(--radius-card) object-cover"
        />
      </div>
    </section>
  )
}

export { MapSearchSection }