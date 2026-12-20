"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";

import { EmptyState, ErrorState, LoadingState } from "@/core/ui-states";
import { Button } from "@/shared/components/ui/button";
import { Pagination } from "@/shared/components/molecules/Pagination";

import { HeartIcon, SearchAlertIcon } from "@/assets/icons/icons";

import { FavoritesToolbar } from "../molecules/FavoritesToolbar";
import { FavoritesGrid } from "./FavoritesGrid";
import { useFavorites } from "../../hooks/useFavoritesData";

import type { FavoritesFilter } from "@/modules/user/favorites/types/types";

const PAGE_SIZE = 20;

function FavoritesView() {
  const t = useTranslations("favorites");

  const [filter, setFilter] = useState<FavoritesFilter>("all");
  const [page, setPage] = useState(1);

  const {
    favorites,
    filteredFavorites,
    isLoading,
    isError,
    remove,
    currentPage,
    totalPages,
  } = useFavorites(filter, page, PAGE_SIZE);

  if (isLoading) {
    return <LoadingState />;
  }

  if (isError) {
    return <ErrorState />;
  }

  if (favorites.length === 0) {
    return (
      <EmptyState
        variant="bordered"
        icon={HeartIcon}
        title={t("empty.title")}
        message={t("empty.description")}
        action={
          <Button nativeButton={false} render={<Link href="/" />}>
            {t("empty.cta")}
          </Button>
        }
      />
    );
  }

  return (
    <>
      <FavoritesToolbar
        filter={filter}
        onFilterChange={(nextFilter) => {
          setFilter(nextFilter);
          setPage(1);
        }}
        count={filteredFavorites.length}
      />

      {filteredFavorites.length > 0 ? (
        <>
          <FavoritesGrid
            favorites={filteredFavorites}
            onRemove={remove}
          />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </>
      ) : (
        <EmptyState
          variant="bordered"
          icon={SearchAlertIcon}
          title={t("noResults")}
        />
      )}
    </>
  );
}

export { FavoritesView };