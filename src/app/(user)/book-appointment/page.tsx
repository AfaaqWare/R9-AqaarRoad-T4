import { Suspense } from "react";
import type { Metadata } from "next";
import { getPageSeo } from "@/core/seo/getPageSeo";
import { LoadingState } from "@/core/ui-states";
import { BookingBenefitsStrip } from "@/modules/appointments/components/molecules/BookingBenefitsStrip";
import { AppointmentBookingSection } from "@/modules/appointments/components/organisms/AppointmentBookingSection";
import { BookingHeroSection } from "@/modules/appointments/components/organisms/BookingHeroSection";

export function generateMetadata(): Promise<Metadata> {
  return getPageSeo("appointments.booking", { noIndex: true });
}

export default function BookAppointmentPage() {
  return (
    <main className="ds-bg flex-1">
      <BookingHeroSection />
      <Suspense fallback={<LoadingState />}>
        <AppointmentBookingSection />
      </Suspense>
      <BookingBenefitsStrip />
    </main>
  );
}
