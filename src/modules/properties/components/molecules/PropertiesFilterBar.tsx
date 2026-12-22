"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { ChevronDown } from "@/assets/icons/icons";
import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/atoms/Icon";
import type { PropertiesFilterBarProps } from "../../types/types";
import { CITY_KEYS, DEVELOPER_KEYS, PRICE_RANGE_KEYS, STATUS_KEYS } from "../../utils/data";

export function PropertiesFilterBar({
  filters,
  onFilterChange,
  onSubmit,
}: PropertiesFilterBarProps) {
  const t = useTranslations("properties.filters");

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit();
  };

  const selectClassName =
    "ds-bg-surface-light focus:ds-bg-card ds-text-secondary-brand focus:ds-border-focus ds-transition-fast h-12 w-full cursor-pointer appearance-none rounded-lg border border-transparent ps-4 pe-10 text-sm font-medium focus:ring-2 focus:ring-ring focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label={t("formAriaLabel")}
      // className="ds-bg-primary-300 ds-border-muted rounded-2xl border p-4 sm:p-6"
      className="ds-bg-gold-light-hover ds-border-muted rounded-2xl border p-4 sm:p-6"
    >
      <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
        {/* 1. City / Area */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="properties-city-filter"
            className="ds-text-secondary-brand text-xs font-medium sm:text-sm"
          >
            {t("cityLabel")}
          </label>
          <div className="relative">
            <select
              id="properties-city-filter"
              value={filters.city}
              onChange={e => onFilterChange("city", e.target.value)}
              className={selectClassName}
            >
              <option value="">{t("allCities")}</option>
              {CITY_KEYS.map(option => (
                <option key={option.value} value={option.value}>
                  {t(option.labelKey)}
                </option>
              ))}
            </select>
            <Icon
              icon={ChevronDown}
              size="md"
              className="text-primary pointer-events-none absolute inset-e-3 top-1/2 -translate-y-1/2"
            />
          </div>
        </div>

        {/* 2. Project Status */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="properties-status-filter"
            className="ds-text-secondary-brand text-xs font-medium sm:text-sm"
          >
            {t("statusLabel")}
          </label>
          <div className="relative">
            <select
              id="properties-status-filter"
              value={filters.projectStatus}
              onChange={e => onFilterChange("projectStatus", e.target.value)}
              className={selectClassName}
            >
              <option value="">{t("allStatuses")}</option>
              {STATUS_KEYS.map(option => (
                <option key={option.value} value={option.value}>
                  {t(option.labelKey)}
                </option>
              ))}
            </select>
            <Icon
              icon={ChevronDown}
              size="md"
              className="text-primary pointer-events-none absolute inset-e-3 top-1/2 -translate-y-1/2"
            />
          </div>
        </div>

        {/* 3. Real Estate Developer */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="properties-developer-filter"
            className="ds-text-secondary-brand text-xs font-medium sm:text-sm"
          >
            {t("developerLabel")}
          </label>
          <div className="relative">
            <select
              id="properties-developer-filter"
              value={filters.developer}
              onChange={e => onFilterChange("developer", e.target.value)}
              className={selectClassName}
            >
              <option value="">{t("allDevelopers")}</option>
              {DEVELOPER_KEYS.map(option => (
                <option key={option.value} value={option.value}>
                  {t(option.labelKey)}
                </option>
              ))}
            </select>
            <Icon
              icon={ChevronDown}
              size="md"
              className="text-primary pointer-events-none absolute inset-e-3 top-1/2 -translate-y-1/2"
            />
          </div>
        </div>

        {/* 4. Price Range */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="properties-price-filter"
            className="ds-text-secondary-brand text-xs font-medium sm:text-sm"
          >
            {t("priceRangeLabel")}
          </label>
          <div className="relative">
            <select
              id="properties-price-filter"
              value={filters.priceRange}
              onChange={e => onFilterChange("priceRange", e.target.value)}
              className={selectClassName}
            >
              <option value="">{t("anyPrice")}</option>
              {PRICE_RANGE_KEYS.map(option => (
                <option key={option.value} value={option.value}>
                  {t(option.labelKey)}
                </option>
              ))}
            </select>
            <Icon
              icon={ChevronDown}
              size="md"
              className="text-primary pointer-events-none absolute inset-e-3 top-1/2 -translate-y-1/2"
            />
          </div>
        </div>

        {/* 5. Search Button */}
        <Button
          type="submit"
          variant="secondary"
          className="ds-shadow-sm h-12 w-full rounded-lg text-2xl font-semibold sm:col-span-2 lg:col-span-1"
        >
          {t("searchButton")}
        </Button>
      </div>
    </form>
  );
}
