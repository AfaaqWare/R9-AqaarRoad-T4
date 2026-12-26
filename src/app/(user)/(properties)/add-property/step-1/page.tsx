import type { Metadata } from "next";
import { getPageSeo } from "@/core/seo/getPageSeo";
import { AddPropertyStep1 } from "@/modules/properties/add-property/components/organisms/AddPropertyStep1";

export function generateMetadata(): Promise<Metadata> {
  return getPageSeo("properties.addProperty", { noIndex: true });
}

export default function AddPropertyStepOnePage() {
  return (
    <main className="mx-auto w-full max-w-[1200px] px-4 py-12">
      <AddPropertyStep1 />
    </main>
  );
}
