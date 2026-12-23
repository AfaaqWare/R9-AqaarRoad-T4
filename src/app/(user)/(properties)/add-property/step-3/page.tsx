import { getPageSeo } from "@/core/seo/getPageSeo";
import { PhotosUploadSection } from "@/modules/properties/add-property/components/organisms/PhotosUploadSection";

export function generateMetadata() {
  return getPageSeo("addProperty", { noIndex: true });
}

export default function AddPropertyStepThreePage() {
  return <div className="mx-auto w-full max-w-163.75" >
     <PhotosUploadSection />
  </div>;
}