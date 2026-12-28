"use client";

import type { SyntheticEvent } from "react";
import { useTranslations } from "next-intl";
import { SelectField } from "@/shared/components/molecules/SelectField";
import { Button } from "@/shared/components/ui/button";
import { FILTER_FIELDS } from "../../utils/data";
import type { PriceRangeKey, PropertiesFilterBarProps } from "../../types/types";

export function PropertiesFilterBar({
  filters,
  onFilterChange,
  onSubmit,
}: PropertiesFilterBarProps) {
  const t = useTranslations("properties.filters");

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label={t("formAriaLabel")}
      className="ds-bg-gold-light-hover ds-border-muted ds-shadow-md rounded-md border px-5 py-4 sm:px-8 sm:py-5"
    >
      <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {FILTER_FIELDS.map(field => (
          <SelectField
            key={field.key}
            variant="filter"
            id={field.id}
            label={t(field.labelKey)}
            placeholder={t(field.placeholderKey)}
            value={filters[field.key]}
            options={field.options.map(option => ({
              value: option.value,
              label: t(option.labelKey),
            }))}
            onChange={value => {
              if (field.key === "priceRange") {
                onFilterChange("priceRange", value as PriceRangeKey | "");
                return;
              }
              onFilterChange(field.key, value);
            }}
          />
        ))}

        <Button
          type="submit"
          className="bg-primary hover:bg-primary-hover ds-transition-fast ds-text-body-xl h-12 w-full rounded-lg font-semibold sm:col-span-2 lg:col-span-1"
        >
          <span className="ds-text-lg ds-text-panel">{t("searchButton")}</span>
        </Button>
      </div>
    </form>
  );
}
