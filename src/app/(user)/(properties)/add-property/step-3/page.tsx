import { getPageSeo } from "@/core/seo/getPageSeo";
import { VideoLinkField } from "@/modules/properties/add-property/components/molecules/VideoLinkField";
import { PhotosUploadSection } from "@/modules/properties/add-property/components/organisms/PhotosUploadSection";
import { StepThreeNavigation } from "@/modules/properties/add-property/components/organisms/StepThreeNavigation";

export function generateMetadata() {
  return getPageSeo("addProperty", { noIndex: true });
}

export default function AddPropertyStepThreePage() {
  return <div className="mx-auto flex w-full max-w-163.75 flex-col gap-(--space-3xl) px-4 py-10 md:px-0">
  <PhotosUploadSection />
  <div className="flex flex-col gap-(--space-md)">
    <VideoLinkField />
    <StepThreeNavigation />
  </div>
</div>
}