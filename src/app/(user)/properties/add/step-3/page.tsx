import { getPageSeo } from "@/core/seo/getPageSeo";

export function generateMetadata() {
  return getPageSeo("addProperty", { noIndex: true });
}

export default function AddPropertyStepThreePage() {
  return <div className="mx-auto w-full max-w-247.5" />;
}