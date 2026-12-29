import { Suspense } from "react";
import { connection } from "next/server";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import HeroSection from "@/modules/guest/home/components/organisms/HeroSection";
import HomeStats from "@/modules/guest/home/components/molecules/HomeStats";
import UserJourney from "@/modules/guest/home/components/organisms/userjourney";
import { MapSearchSection } from "@/modules/guest/home/components/organisms/MapSearchSection";
import { SpecialDevelopersSec } from "@/modules/guest/components/organisms/SpecialDevelopersSec";
import { FeaturedPropertiesSection } from "@/modules/guest/public-properties/browse/components/organisms/FeaturedPropertiesSection";
import TestimonialSection from "@/modules/guest/home/components/organisms/TestimonialSection";
import { listPropertiesApi } from "@/modules/guest/public-properties/browse/api/listPropertiesApi";
import { FEATURED_PROPERTIES_QUERY_PARAMS } from "@/modules/guest/public-properties/browse/data/featuredProperties.data";
import { FeaturedPropertiesSkeleton } from "@/shared/components/molecules/FeaturedPropertiesSkeleton";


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
  await connection();

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["public-properties", "featured", FEATURED_PROPERTIES_QUERY_PARAMS],
    queryFn: () => listPropertiesApi(FEATURED_PROPERTIES_QUERY_PARAMS),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <FeaturedPropertiesSection />
    </HydrationBoundary>
  );
}

function FeaturedFallback() {
  return (
    <div className="mx-auto w-full max-w-[var(--container-width)] px-4">
      <FeaturedPropertiesSkeleton />
    </div>
  );
}