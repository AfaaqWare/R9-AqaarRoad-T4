
// import { MapSearchSection } from "@/modules/guest/components/organisms/home/MapSearchSection"
import {SpecialDevelpoersSec}  from "@/modules/guest/components/organisms/SpecialDevelpoersSec"
import ReviewSection from "@/modules/guest/components/organisms/ReviewSection";
import TestimonialCard from "@/modules/guest/components/organisms/TestimonialCard";
import UserJourney from "@/modules/guest/home/components/organisms/userjourney";
import { MapSearchSection } from "@/modules/guest/home/components/organisms/MapSearchSection";
import { SpecialDevelopersSec } from "@/modules/guest/components/organisms/SpecialDevelopersSec";
import ReviewSection from "@/modules/guest/components/organisms/ReviewSection";
import TestimonialCard from "@/modules/guest/components/organisms/TestimonialCard";
import HeroSection from "@/modules/guest/home/components/organisms/HeroSection";

export default function Home() {
  return (
    <main>
      {/* <MapSearchSection /> */}
  	  <SpecialDevelpoersSec />	
      <HeroSection />
      <UserJourney/>
      <MapSearchSection />
      <SpecialDevelopersSec />
      <ReviewSection />
      <TestimonialCard />
    </main>
  );
}
