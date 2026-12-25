import { useTranslations } from "next-intl";
  import { SectionHeader } from "@/shared/components/molecules/SectionHeader";
import { MAX_IMAGES, MIN_IMAGES } from "../../utils/constants";
import { PhotosUploader } from "./PhotosUploader";

const HEADING_ID = "property-photos-heading";

export function PhotosUploadSection() {
  const t = useTranslations("addProperty.stepThree.photos");

  return (
    <section aria-labelledby={HEADING_ID} className="flex flex-col gap-(--space-xl)">

<SectionHeader
  size="sm"
  titleId={HEADING_ID}
  title={t("title")}
  description={t("description", { min: MIN_IMAGES, max: MAX_IMAGES })}
/>
<PhotosUploader />
    </section>
  );
}