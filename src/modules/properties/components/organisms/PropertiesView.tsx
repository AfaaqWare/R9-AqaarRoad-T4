"use client";

import { useTranslations } from "next-intl";
import { ErrorState, LoadingState } from "@/core/ui-states";
import { Grid } from "@/shared/components/atoms/Grid";
import { Text } from "@/shared/components/atoms/Text";
import { PropertyCard } from "@/shared/components/molecules/PropertyCard";
import { useProperties } from "../../hooks/useProperties";
import { PropertiesFilterBar } from "../molecules/PropertiesFilterBar";
import { PropertiesPagination } from "../molecules/PropertiesPagination";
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

  const activeLocationSummary = appliedFilters.city || t("resultsHeader.defaultLocation");

  return (
    <section className="mx-auto flex w-full flex-col gap-8 px-7 py-8 sm:px-6 lg:px-30">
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
                isFavorited: Boolean(property.isFavorited),
              }}
              href={`/properties/${property.id}`}
              onFavoriteToggle={toggleFavorite}
            />
          )}
        />
      ) : (
        <div className="ds-bg-primary-300 ds-border-muted flex flex-col items-center justify-center rounded-2xl border py-16 text-center">
          <Text size="md" weight="semibold">
            {t("emptyState")}
          </Text>
        </div>
      )}

      {!isLoading && !isError && (
        <PropertiesPagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </section>
  );
}
