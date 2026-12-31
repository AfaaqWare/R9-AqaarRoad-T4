import { Suspense } from "react";
import type { Metadata } from "next";
import { getPageSeo } from "@/core/seo/getPageSeo";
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
      <Suspense
        fallback={
          <section className="min-h-[60vh] w-full ds-bg py-12 md:py-16" />
        }
      >
        <AppointmentBookingSection />
      </Suspense>
      <BookingBenefitsStrip />
    </main>
  );
}
