
import HeroSection from "@/modules/guest/home/components/organisms/HeroSection";
import { SpecialDevelopersSec } from "@/modules/guest/components/organisms/SpecialDevelopersSec";
import UserJourney from "@/modules/guest/home/components/organisms/userjourney";
import { MapSearchSection } from "@/modules/guest/home/components/organisms/MapSearchSection";
import ReviewSection from "@/modules/guest/components/organisms/ReviewSection";
import TestimonialCard from "@/modules/guest/components/organisms/TestimonialCard";

export default function Home() {
  return (
    <main>
      {/* <MapSearchSection /> */}
      <HeroSection />
      <UserJourney/>
      <MapSearchSection />
      <SpecialDevelopersSec />
      <ReviewSection />
      <TestimonialCard />
    </main>
  );
}
