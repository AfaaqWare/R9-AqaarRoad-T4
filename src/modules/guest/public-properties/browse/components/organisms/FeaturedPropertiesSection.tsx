"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { isAxiosError } from "axios";
import { toast } from "sonner";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/shared/components/ui/carousel";
import { PropertyCard } from "@/shared/components/molecules/PropertyCard";
import { SectionHeader } from "@/shared/components/molecules/SectionHeader";
import { FeaturedPropertiesSkeleton } from "@/shared/components/molecules/FeaturedPropertiesSkeleton";
import { EmptyState, ErrorState } from "@/core/ui-states";
import { parseApiError } from "@/shared/api/parseApiError";
import useAddFavorite from "@/shared/hooks/useAddFavorite";
import useRemoveFavorite from "@/shared/hooks/useRemoveFavorite";
import { useGetAllProperties } from "@/shared/hooks/useGetAllProperties";
import {
  FEATURED_PROPERTIES_FALLBACK_IMAGE,
  FEATURED_PROPERTIES_QUERY_PARAMS,
} from "../../data/featuredProperties.data";

const ARROW_CLASS =
  "static translate-x-0 translate-y-0 border-0 bg-transparent text-secondary shadow-none hover:bg-transparent disabled:opacity-100";

export function FeaturedPropertiesSection() {
  const t = useTranslations("guest.home.featuredProperties");
  const tError = useTranslations("ui-state.error");
  const isRtl = useLocale() === "ar";

  const { data, isLoading, isError, refetch } = useGetAllProperties(
    FEATURED_PROPERTIES_QUERY_PARAMS,
  );

  const addFavorite = useAddFavorite();
  const removeFavorite = useRemoveFavorite();
  const [favoritedOverrides, setFavoritedOverrides] = useState<
    Record<string, boolean>
  >({});

  const properties = data?.items ?? [];
  const hasProperties = !isLoading && !isError && properties.length > 0;

  const handleFavoriteToggle = (propertyId: string, currentState: boolean) => {
    setFavoritedOverrides((prev) => ({ ...prev, [propertyId]: !currentState }));

    const mutation = currentState ? removeFavorite : addFavorite;
    mutation.mutate(propertyId, {
      onError: (err) => {
        setFavoritedOverrides((prev) => ({
          ...prev,
          [propertyId]: currentState,
        }));

        if (isAxiosError(err) && err.response?.status === 401) {
          toast.error(t("loginRequiredForFavorite"));
          return;
        }

        const parsed = parseApiError(err, tError("default"));
        toast.error(parsed.formMessage ?? tError("default"));
      },
    });
  };

  const renderContent = () => {
    if (isLoading) return <FeaturedPropertiesSkeleton />;
    if (isError) return <ErrorState onRetry={() => refetch()} />;
    if (properties.length === 0) {
      return (
        <EmptyState
          variant="bordered"
          title={t("emptyTitle")}
          message={t("emptyMessage")}
        />
      );
    }

    return (
      <CarouselContent>
        {properties.map((property) => {
          const isFavorited =
            favoritedOverrides[property.id] ?? Boolean(property.isFavorited);

          return (
            <CarouselItem
              key={property.id}
              className="basis-full sm:basis-1/2 lg:basis-1/3"
            >
              <PropertyCard
                property={{
                  ...property,
                  bedroomsCount: property.bedroomsCount ?? 0,
                  bathroomsCount: property.bathroomsCount ?? 0,
                  primaryImage:
                    property.primaryImage ?? FEATURED_PROPERTIES_FALLBACK_IMAGE,
                  isFavorited,
                }}
                href={`/properties/${property.id}`}
                onFavoriteToggle={(id) => handleFavoriteToggle(id, isFavorited)}
              />
            </CarouselItem>
          );
        })}
      </CarouselContent>
    );
  };

  return (
    <section className="mx-auto w-full max-w-[var(--container-width)] px-4">
      <Carousel
        opts={{ align: "start", direction: isRtl ? "rtl" : "ltr" }}
        className="flex flex-col gap-6"
      >
        <div className="flex items-center justify-between gap-4">
          <SectionHeader title={t("title")} titleAs="h2" />
          {hasProperties && (
            <div className="hidden items-center gap-6 sm:flex">
              <CarouselPrevious aria-label={t("previous")} className={ARROW_CLASS} />
              <CarouselNext aria-label={t("next")} className={ARROW_CLASS} />
            </div>
          )}
        </div>
        {renderContent()}
      </Carousel>
    </section>
  );
}