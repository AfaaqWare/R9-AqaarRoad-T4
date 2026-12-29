"use client";

import { useLocale, useTranslations } from "next-intl";
import { BedDouble, Bath, Maximize2, Building2, Tag, MapPin } from "lucide-react";
import { Card, CardContent } from "@/shared/components/ui/card";
import { formatNumber } from "@/shared/utils/format";
import type { PropertyDetailsResponse } from "../../types/propertyDetails.types";

interface PropertySummaryCardProps {
  property: PropertyDetailsResponse;
}

export function PropertySummaryCard({ property }: PropertySummaryCardProps) {
  const t = useTranslations("propertyDetails");
  const locale = useLocale();

  const { title, location, pricing, areaSize, areaUnit, bedroomsCount, bathroomsCount, classification } = property;

  const locationParts = [location.address, location.city, location.state].filter(Boolean);
  const locationText = locationParts.join("، ");

  const formattedPrice = formatNumber(pricing.price, locale);
  const rentPeriodKey = pricing.rentPeriod ? `rentPeriod.${pricing.rentPeriod.toLowerCase()}` : null;
  const rentPeriodLabel = rentPeriodKey && t.has(rentPeriodKey) ? t(rentPeriodKey) : pricing.rentPeriod;

  const purposeKey = `purpose.${classification.purpose.toLowerCase()}`;
  const purposeLabel = t.has(purposeKey) ? t(purposeKey) : classification.purpose;

  const unitKey = `areaUnit.${areaUnit.toLowerCase()}`;
  const unitLabel = t.has(unitKey) ? t(unitKey) : areaUnit;

  const specs = [
    {
      key: "area",
      icon: Maximize2,
      value: `${formatNumber(areaSize, locale)} ${unitLabel}`,
      label: t("specs.area"),
    },
    {
      key: "bedrooms",
      icon: BedDouble,
      value: formatNumber(bedroomsCount, locale),
      label: t("specs.bedrooms"),
    },
    {
      key: "bathrooms",
      icon: Bath,
      value: formatNumber(bathroomsCount, locale),
      label: t("specs.bathrooms"),
    },
    {
      key: "type",
      icon: Building2,
      value: classification.propertyTypeName,
      label: t("specs.propertyType"),
    },
    {
      key: "purpose",
      icon: Tag,
      value: purposeLabel,
      label: t("specs.purpose"),
    },
  ];

  return (
    <Card className="border-border bg-card shadow-xs">
      <CardContent className="p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1.5">
            <h1 className="text-xl font-bold text-foreground sm:text-2xl">{title}</h1>
            {locationText ? (
              <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0 text-primary" />
                <span>{locationText}</span>
              </p>
            ) : null}
          </div>

          <div className="flex shrink-0 items-baseline gap-1.5 sm:text-end">
            <span className="text-xl font-bold text-foreground sm:text-2xl">
              {formattedPrice}
            </span>
            <span className="text-sm font-medium text-muted-foreground">{pricing.currency}</span>
            {rentPeriodLabel ? (
              <span className="text-sm text-muted-foreground">/ {rentPeriodLabel}</span>
            ) : null}
          </div>
        </div>

        <hr className="my-5 border-border" />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-border rtl:lg:divide-x-reverse">
          {specs.map((spec) => {
            const SpecIcon = spec.icon;
            return (
              <div
                key={spec.key}
                className="flex flex-col items-center justify-center gap-1 text-center lg:px-4"
              >
                <div className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                  <SpecIcon className="h-4 w-4 text-primary" />
                  <span>{spec.value}</span>
                </div>
                <span className="text-xs text-muted-foreground">{spec.label}</span>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
