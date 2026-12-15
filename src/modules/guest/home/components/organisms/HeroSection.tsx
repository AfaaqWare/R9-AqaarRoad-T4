"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { heroImage } from "@/assets/images/images";
import SearchComponent from "../molecules/SearchComponent";
import {
  FilterType,
  RealEstateHeroProps,
  SearchFilters,
} from "../../../types/types";

// ============================================================================
// Main Component
// ============================================================================

export default function HeroSection({
  onSearchSubmit,
  heroImageUrl = heroImage.src,
}: RealEstateHeroProps) {
  const [filters, setFilters] = useState<FilterType>({
    activeTab: "buy",
    locationQuery: "",
    propertyType: "",
    budget: "",
  });

  const [, setSearchFeedback] = useState<SearchFilters | null>(null);

  const handleDismissFeedback = useCallback(() => {
    setSearchFeedback(null);
  }, []);

  void handleDismissFeedback;

  return (
    <div className="font-sans min-h-screen bg-background text-foreground ds-transition selection:bg-(--gold-normal)/30">
      {/* Hero Section Wrapper */}
      <section
        aria-label="البحث عن العقارات"
        className="relative w-full pb-28 sm:pb-32"
      >
        {/* Background Image & Twilight Atmospheric Overlay */}
        <div className="relative w-full z-0 min-h-135 sm:min-h-150 lg:min-h-160 flex flex-col items-center justify-start pt-7 sm:pt-10 px-4 sm:px-6 lg:px-8 overflow-visible">
          <Image
            src={heroImageUrl}
            alt="واجهة فيلا فاخرة حديثة وقت الغروب"
            fill
            priority
            sizes="100vw"
            quality={85}
            className="object-cover object-center -z-20 select-none"
          />

          <div
            className="absolute inset-0 -z-10 bg-linear-to-b from-(--blue-darker)/75 via-(--blue-dark)/40 to-(--blue-darker)/65"
            aria-hidden="true"
          />

          {/* Main Centered Hero Content */}
          <header className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center text-center">
            <div className="relative w-full max-w-220 rounded-2xl bg-(--blue-dark)/55 backdrop-blur-lg border border-white/15 ds-shadow-card px-6 sm:px-12 pt-0 pb-7 sm:pb-8">
              <div className="mx-auto w-fit bg-(--gold-light)/95 backdrop-blur-sm text-(--gold-darker) px-8 sm:px-12 py-2 rounded-b-2xl rounded-t-lg ds-shadow-sm border-x border-b border-(--gold-light-active)">
                <span className="text-xs sm:text-sm font-bold tracking-wide">
                  المنصة العقارية الرائدة في مصر
                </span>
              </div>

              <p className="mt-5 sm:mt-6 text-(--gold-normal) text-base sm:text-xl md:text-[21px] font-bold leading-relaxed">
                نقدم لك تجربة بحث عقارية متكاملة تجمع بين التكنولوجيا المتقدمة
                والخبرة المحلية
                <br className="hidden sm:inline" /> لمساعدتك في العثور على
                المكان المثالي.
              </p>
            </div>

            <h1 className="mt-4 sm:mt-5 font-heading text-white text-3xl sm:text-5xl md:text-[54px] font-extrabold leading-tight tracking-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.65)]">
              اكتشف منزلك القادم في قلب
              <br />
              الجمهورية
            </h1>
          </header>

          <SearchComponent
            onSearchSubmit={onSearchSubmit}
            filters={filters}
            setFilters={setFilters}
          />
        </div>
      </section>
    </div>
  );
}
