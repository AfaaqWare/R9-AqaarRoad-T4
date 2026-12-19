
"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";

import { EmptyState, ErrorState, LoadingState } from "@/core/ui-states";
import { Button } from "@/shared/components/ui/button";
import { HeartIcon, SearchAlertIcon } from "@/assets/icons/icons";

import { FavoritesToolbar } from "../molecules/FavoritesToolbar";
import { FavoritesGrid } from "./FavoritesGrid";
import { useFavorites } from "../../hooks/useFavoritesData";

import type { FavoritesFilter } from "@/modules/favorites/types/types";



function FavoritesView() {
  const t = useTranslations("favorites");

  const [filter, setFilter] = useState<FavoritesFilter>("all");

  const {
    favorites,
    filteredFavorites,
    isLoading,
    isError,
    remove,
  } = useFavorites(filter);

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
        onFilterChange={setFilter}
        count={filteredFavorites.length}
      />

      {filteredFavorites.length > 0 ? (
        <FavoritesGrid
          favorites={filteredFavorites}
          onRemove={remove}
        />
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
