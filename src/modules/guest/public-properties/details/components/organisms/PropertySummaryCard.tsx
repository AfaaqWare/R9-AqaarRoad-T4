"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Button } from "@/shared/components/ui/button";
import { Title } from "@/shared/components/atoms/Title";
import { Text } from "@/shared/components/atoms/Text";
import { List } from "@/shared/components/atoms/List";
import { HeartIcon, MapPinIcon } from "@/assets/icons/icons";
import { formatNumber } from "@/shared/utils/format";
import useAddFavorite from "@/shared/hooks/useAddFavorite";
import useRemoveFavorite from "@/shared/hooks/useRemoveFavorite";
import { cn } from "@/lib/utils";
import { PROPERTY_SPECS_CONFIG } from "../../data/propertyDetails.constants";
import type { PropertySummaryCardProps } from "../../types/propertyDetails.types";

export function PropertySummaryCard({ property }: PropertySummaryCardProps) {
  const t = useTranslations("propertyDetails");
  const locale = useLocale();

  const {
    id,
    title,
    location,
    pricing,
    areaSize,
    areaUnit,
    bedroomsCount,
    bathroomsCount,
    classification,
    isFavorited: initialFavorited,
  } = property;

  const [isFavorited, setIsFavorited] = useState(Boolean(initialFavorited));
  const { mutate: addFavorite, isPending: isAdding } = useAddFavorite();
  const { mutate: removeFavorite, isPending: isRemoving } = useRemoveFavorite();
  const isTogglingFavorite = isAdding || isRemoving;

  const handleFavoriteToggle = () => {
    if (isTogglingFavorite) return;
    if (isFavorited) {
      setIsFavorited(false);
      removeFavorite(id, {
        onError: () => setIsFavorited(true),
      });
    } else {
      setIsFavorited(true);
      addFavorite(id, {
        onError: () => setIsFavorited(false),
      });
    }
  };

  const locationParts = [location.address, location.city, location.state].filter(Boolean);
  const locationText = locationParts.join("، ");

  const formattedPrice = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: pricing.currency,
    maximumFractionDigits: 0,
  }).format(pricing.price);

  const rentPeriodKey = pricing.rentPeriod ? `rentPeriod.${pricing.rentPeriod.toLowerCase()}` : null;
  const rentPeriodLabel = rentPeriodKey && t.has(rentPeriodKey) ? t(rentPeriodKey) : pricing.rentPeriod;

  const purposeKey = `purpose.${classification.purpose.toLowerCase()}`;
  const purposeLabel = t.has(purposeKey) ? t(purposeKey) : classification.purpose;

  const propertyTypeKey = `propertyType.${classification.propertyTypeName.toLowerCase()}`;
  const propertyTypeLabel = t.has(propertyTypeKey)
    ? t(propertyTypeKey)
    : classification.propertyTypeName;

  const unitKey = `areaUnit.${areaUnit.toLowerCase()}`;
  const unitLabel = t.has(unitKey) ? t(unitKey) : areaUnit;

  const specValueMap: Record<string, string> = {
    area: `${formatNumber(areaSize, locale)} ${unitLabel}`,
    bedrooms: formatNumber(bedroomsCount, locale),
    bathrooms: formatNumber(bathroomsCount, locale),
    type: propertyTypeLabel,
    purpose: purposeLabel,
  };

  const specs = PROPERTY_SPECS_CONFIG.map((item) => ({
    ...item,
    value: specValueMap[item.key] ?? "",
    label: t(item.labelKey),
  }));

  return (
    <Card className="border-0 bg-muted/40 shadow-none rounded-xl">
      <CardContent className="p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1.5">
            <Title as="h1" size="md" className="text-xl font-bold text-foreground sm:text-2xl">
              {title}
            </Title>
            {locationText ? (
              <Text className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPinIcon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{locationText}</span>
              </Text>
            ) : null}
          </div>

          <div className="flex shrink-0 items-center gap-3 sm:text-end">
            <div className="flex items-baseline gap-1.5">
              <Text as="span" className="text-xl font-bold text-foreground sm:text-2xl">
                {formattedPrice}
              </Text>
              {rentPeriodLabel ? (
                <Text as="span" className="text-sm text-muted-foreground">
                  / {rentPeriodLabel}
                </Text>
              ) : null}
            </div>

            <Button
              type="button"
              variant="icon-soft"
              size="icon-xl"
              aria-label={t("favorite", { title })}
              aria-pressed={isFavorited}
              disabled={isTogglingFavorite}
              onClick={handleFavoriteToggle}
              className={cn(
                "shrink-0",
                isFavorited
                  ? "text-destructive hover:text-secondary"
                  : "text-secondary hover:text-destructive"
              )}
            >
              <HeartIcon
                aria-hidden="true"
                fill={isFavorited ? "currentColor" : "none"}
                className={cn(isFavorited && "[&_path]:fill-current")}
              />
            </Button>
          </div>
        </div>

        <hr className="my-5 border-primary/25" />

        <List
          items={specs}
          getKey={(spec) => spec.key}
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-primary/25 rtl:lg:divide-x-reverse"
          renderItem={(spec) => {
            const SpecIcon = spec.icon;
            return (
              <div className="flex flex-col items-center justify-center gap-1.5 text-center lg:px-4">
                <SpecIcon className="h-4 w-4 text-primary" aria-hidden="true" />
                <Text as="span" className="text-sm font-bold text-foreground">
                  {spec.value}
                </Text>
                <Text as="span" className="text-xs text-muted-foreground">
                  {spec.label}
                </Text>
              </div>
            );
          }}
        />

        <hr className="mt-5 border-primary/25" />
      </CardContent>
    </Card>
  );
}
