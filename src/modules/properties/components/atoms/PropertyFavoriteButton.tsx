"use client";

import { useTranslations } from "next-intl";
import { HeartIcon } from "@/assets/icons/icons";
import { cn } from "@/lib/utils";
import { Button } from "@/shared/components/ui/button";

interface PropertyFavoriteButtonProps {
  isFavorite: boolean;
  title: string;
  onToggle: () => void;
}

export function PropertyFavoriteButton({
  isFavorite,
  title,
  onToggle,
}: PropertyFavoriteButtonProps) {
  const t = useTranslations("properties.propertyCard");

  return (
    <Button
      type="button"
      variant="icon-soft"
      size="icon-xl"
      onClick={onToggle}
      aria-pressed={isFavorite}
      aria-label={isFavorite ? t("removeFromFavorites", { title }) : t("addToFavorites", { title })}
      className={cn(
        "ds-shadow-sm ds-transition-fast relative z-10 hover:opacity-90",
        isFavorite ? "ds-text-error-notification" : "ds-text-secondary-brand"
      )}
    >
      <HeartIcon
        className="size-5"
        strokeWidth={2}
        fill={isFavorite ? "currentColor" : "none"}
        aria-hidden="true"
      />
    </Button>
  );
}
