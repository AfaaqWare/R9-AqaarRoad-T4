import type { Metadata } from "next";
import TermsContentSection from "@/modules/guest/components/organisms/TermsContentSection";

export const metadata: Metadata = {
  title: "الشروط والأحكام | Aqar Road",
  description: "الشروط والأحكام المنظمة لاستخدام منصة عقار رود للخدمات العقارية الرقمية.",
};

// Renders the public Terms and Conditions page inside the guest route group.
export default function TermsAndConditionsPage() {
  return (
    <div className="ds-bg-primary-300 flex-1">
      <TermsContentSection />
    </div>
  );
}
