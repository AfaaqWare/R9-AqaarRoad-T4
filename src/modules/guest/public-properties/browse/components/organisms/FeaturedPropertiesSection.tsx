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
import { EmptyState, ErrorState } from "@/core/ui-states";
import { parseApiError } from "@/shared/api/parseApiError";
import useAddFavorite from "@/shared/hooks/useAddFavorite";
import useRemoveFavorite from "@/shared/hooks/useRemoveFavorite";
import { useListProperties } from "../../hooks/useListProperties";
import { FALLBACK_PROPERTY_IMAGE } from "../../types/property.types";

function FeaturedPropertiesSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className="h-[340px] animate-pulse rounded-2xl bg-muted/60"
        />
      ))}
    </div>
  );
}

export function FeaturedPropertiesSection() {
  const t = useTranslations("featuredProperties");
  const locale = useLocale();
  const isRtl = locale === "ar";

  const { data, isLoading, isError, error, refetch } = useListProperties({
    page: 1,
    pageSize: 10,
  });

  const addFavorite = useAddFavorite();
  const removeFavorite = useRemoveFavorite();
  const [favoritedOverrides, setFavoritedOverrides] = useState<
    Record<string, boolean>
  >({});

  const properties = (data ?? []).slice(0, 10);

  const handleFavoriteToggle = (propertyId: string, currentState: boolean) => {
    const nextState = !currentState;
    setFavoritedOverrides((prev) => ({ ...prev, [propertyId]: nextState }));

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

        const parsed = parseApiError(err, t("errorFallback"));
        toast.error(parsed.formMessage ?? t("errorFallback"));
      },
    });
  };

  return (
    <section className="container mx-auto px-4">
      {isLoading ? (
        <div className="flex flex-col gap-6">
          <div className="h-8 w-56 animate-pulse rounded-md bg-muted/60" />
          <FeaturedPropertiesSkeleton />
        </div>
      ) : isError ? (
        <div className="flex flex-col gap-6">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
            {t("title")}
          </h2>
          <ErrorState
            message={
              parseApiError(error, t("errorFallback")).formMessage ??
              t("errorFallback")
            }
            onRetry={() => refetch()}
            retryLabel={t("retry")}
          />
        </div>
      ) : properties.length === 0 ? (
        <div className="flex flex-col gap-6">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
            {t("title")}
          </h2>
          <EmptyState
            variant="bordered"
            title={t("emptyTitle")}
            message={t("emptyMessage")}
          />
        </div>
      ) : (
        <Carousel
          opts={{
            align: "start",
            direction: isRtl ? "rtl" : "ltr",
          }}
          className="flex flex-col gap-6"
        >
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
              {t("title")}
            </h2>
            <div className="flex items-center gap-2">
              <CarouselPrevious
                aria-label={t("previous")}
                className="static translate-x-0 translate-y-0"
              />
              <CarouselNext
                aria-label={t("next")}
                className="static translate-x-0 translate-y-0"
              />
            </div>
          </div>

          <CarouselContent>
            {properties.map((property) => {
              const isFavorited =
                favoritedOverrides[property.id] ?? Boolean(property.isFavorited);
              const primaryImage =
                property.primaryImage?.trim() || FALLBACK_PROPERTY_IMAGE;

              return (
                <CarouselItem
                  key={property.id}
                  className="basis-full sm:basis-1/2 lg:basis-1/3"
                >
                  <PropertyCard
                    property={{ ...property, primaryImage, isFavorited }}
                    href={`/properties/${property.id}`}
                    onFavoriteToggle={(id) =>
                      handleFavoriteToggle(id, isFavorited)
                    }
                  />
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </Carousel>
      )}
    </section>
  );
}
