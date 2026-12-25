import type { Metadata } from "next";
import { getPageSeo } from "@/core/seo/getPageSeo";
import { AddPropertyStep1 } from "@/modules/properties/add-property/components/organisms/AddPropertyStep1";

export function generateMetadata(): Promise<Metadata> {
  return getPageSeo("properties.addProperty", { noIndex: true });
}

// Temporary preview route for Add Property Step 1 until the full 4-step wizard is integrated.
export default function AddPropertyPage() {
  return (
    <main className="mx-auto w-full max-w-[1200px] px-4 py-12">
      <AddPropertyStep1 />
    </main>
  );
}
