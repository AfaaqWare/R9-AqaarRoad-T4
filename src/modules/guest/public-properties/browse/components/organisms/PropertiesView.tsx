// src/modules/guest/public-properties/browse/components/organisms/PropertiesView.tsx
"use client";

import { useTranslations } from "next-intl";
import { SearchAlertIcon } from "@/assets/icons/icons";
import { EmptyState, ErrorState, LoadingState } from "@/core/ui-states";
import { Grid } from "@/shared/components/atoms/Grid";
import { Pagination } from "@/shared/components/molecules/Pagination";
import { PropertyCard } from "@/shared/components/molecules/PropertyCard";
import { useProperties } from "../../hooks/useProperties";
import { CITY_OPTIONS } from "../../utils/data";
import { PropertiesFilterBar } from "../molecules/PropertiesFilterBar";
import { PropertiesResultsHeader } from "../molecules/PropertiesResultHeader";

export function PropertiesView() {
  const t = useTranslations("properties");

  const {
    properties,
    totalCount,
    draftFilters,
    appliedFilters,
    sortBy,
    currentPage,
    totalPages,
    isLoading,
    isError,
    refetch,
    updateDraftFilter,
    applyFilters,
    toggleFavorite,
    setSortBy,
    setCurrentPage,
  } = useProperties();

  const selectedCity = CITY_OPTIONS.find(option => option.value === appliedFilters.city);
  const activeLocationSummary = selectedCity
    ? t(`filters.${selectedCity.labelKey}`)
    : t("resultsHeader.defaultLocation");

  return (
    <section className="mx-auto flex w-full max-w-(--container-width) flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
      <PropertiesFilterBar
        filters={draftFilters}
        onFilterChange={updateDraftFilter}
        onSubmit={applyFilters}
      />

      <PropertiesResultsHeader
        totalCount={totalCount}
        activeLocationSummary={activeLocationSummary}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {isLoading ? (
        <LoadingState />
      ) : isError ? (
        <ErrorState onRetry={refetch} />
      ) : properties.length > 0 ? (
        <Grid
          items={properties}
          getKey={property => property.id}
          renderItem={property => (
            <PropertyCard
              property={{
                ...property,
                bedroomsCount: property.bedroomsCount ?? 0,
                bathroomsCount: property.bathroomsCount ?? 0,
                isFavorited: Boolean(property.isFavorited),
              }}
              href={`/properties/${property.id}`}
              onFavoriteToggle={toggleFavorite}
            />
          )}
        />
      ) : (
        <EmptyState variant="bordered" icon={SearchAlertIcon} title={t("emptyState")} />
      )}

      {!isLoading && !isError && (
        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      )}
    </section>
  );
}
