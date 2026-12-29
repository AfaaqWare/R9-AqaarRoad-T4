import { Suspense } from "react";
import { HydrationBoundary } from "@tanstack/react-query";
import HeroSection from "@/modules/guest/home/components/organisms/HeroSection";
import HomeStats from "@/modules/guest/home/components/molecules/HomeStats";
import UserJourney from "@/modules/guest/home/components/organisms/userjourney";
import { MapSearchSection } from "@/modules/guest/home/components/organisms/MapSearchSection";
import { SpecialDevelopersSec } from "@/modules/guest/components/organisms/SpecialDevelopersSec";
import { FeaturedPropertiesSection } from "@/modules/guest/public-properties/browse/components/organisms/FeaturedPropertiesSection";
import { FeaturedFallback } from "@/modules/guest/public-properties/browse/components/molecules/FeaturedFallback";
import { prefetchFeaturedProperties } from "@/modules/guest/public-properties/browse/hooks/prefetchFeaturedProperties";
import TestimonialSection from "@/modules/guest/home/components/organisms/TestimonialSection";


export default function Home() {
  return (
    <main className="flex flex-col gap-16 pb-16 sm:gap-20 sm:pb-20">
      <div className="flex flex-col">
        <HeroSection />
        <HomeStats />
      </div>
      <UserJourney />
      <MapSearchSection />
      <SpecialDevelopersSec />
      <TestimonialSection />
      <Suspense fallback={<FeaturedFallback />}>
        <FeaturedProperties />
      </Suspense>
    </main>
  );
}

async function FeaturedProperties() {
  const dehydratedState = await prefetchFeaturedProperties();

  return (
    <HydrationBoundary state={dehydratedState}>
      <FeaturedPropertiesSection />
    </HydrationBoundary>
  );
}