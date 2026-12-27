// src/modules/guest/public-properties/browse/components/molecules/PropertiesResultHeader.tsx
"use client";

import { useTranslations } from "next-intl";
import { ChevronDown } from "@/assets/icons/icons";
import { Title } from "@/shared/components/atoms/Title";
import { Text } from "@/shared/components/atoms/Text";
import { Icon } from "@/shared/components/atoms/Icon";
import { SORT_OPTION_KEYS } from "../../utils/data";
import type { PropertiesResultsHeaderProps, PropertySortOption } from "../../types/types";

export function PropertiesResultsHeader({
  totalCount,
  activeLocationSummary,
  sortBy,
  onSortChange,
}: PropertiesResultsHeaderProps) {
  const t = useTranslations("properties.resultsHeader");

  return (
    <header className="flex flex-col justify-between gap-4 py-2 sm:flex-row sm:items-center">
      <div className="flex flex-col gap-1.5">
        <Title as="h1" size="md">
          {t("title", { count: totalCount })}
        </Title>
        <Text size="md" weight="semibold">
          {t("subtitle", { location: activeLocationSummary })}
        </Text>
      </div>

      <div className="ds-bg-gold-light-hover ds-border-primary flex h-12 w-fit items-center gap-3 rounded-xl border px-4">
        <label
          htmlFor="properties-sort-select"
          className="ds-text-gold-dark shrink-0 text-sm font-bold sm:text-base"
        >
          {t("sortBy")}
        </label>
        <div className="relative flex items-center">
          <select
            id="properties-sort-select"
            value={sortBy}
            onChange={e => onSortChange(e.target.value as PropertySortOption)}
            className="ds-text-gold-dark w-25 cursor-pointer appearance-none bg-transparent ps-1 pe-6 text-sm font-bold focus:outline-none sm:text-base"
          >
            {SORT_OPTION_KEYS.map(option => (
              <option
                key={option.value}
                value={option.value}
                className="ds-bg-card ds-text-primary"
              >
                {t(option.labelKey)}
              </option>
            ))}
          </select>
          <Icon
            icon={ChevronDown}
            size="md"
            className="ds-text-gold-dark pointer-events-none absolute inset-e-0 top-1/2 -translate-y-1/2"
          />
        </div>
      </div>
    </header>
  );
}
