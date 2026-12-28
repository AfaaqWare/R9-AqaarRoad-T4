
import HeroSection from "@/modules/guest/home/components/organisms/HeroSection";
import HomeStats from "@/modules/guest/home/components/molecules/HomeStats";
import UserJourney from "@/modules/guest/home/components/organisms/userjourney";
import { MapSearchSection } from "@/modules/guest/home/components/organisms/MapSearchSection";
import { SpecialDevelopersSec } from "@/modules/guest/components/organisms/SpecialDevelopersSec";
import TestimonialSection from "@/modules/guest/home/components/organisms/TestimonialSection";

export default function Home() {
  return (
    <main className="flex flex-col gap-16 sm:gap-20">
      <div className="flex flex-col">
        <HeroSection />
        <HomeStats />
      </div>
      <UserJourney />
      <MapSearchSection />
      <SpecialDevelopersSec />
      <TestimonialSection />
    </main>
  );
}
