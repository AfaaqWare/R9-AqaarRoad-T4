"use client";

import React, { useCallback, useMemo } from "react";
import { Banknote, Building2, MapPin, Search } from "lucide-react";
import SelectDroplist from "../../../components/atoms/SelectDroplist";
import {
  BUDGET_RANGES,
  CATEGORY_TABS,
  PROPERTY_TYPES,
} from "../../../utils/data";
import { SearchFilters, SearchPropType } from "../../../types/types";

export default function SearchComponent({
  onSearchSubmit,
  filters,
  setFilters,
}: SearchPropType) {
  const activeTabLabel = useMemo(
    () =>
      CATEGORY_TABS.find((tab) => tab.id === filters.activeTab)?.label ??
      CATEGORY_TABS[0].label,
    [filters.activeTab],
  );

  const handleSearch = useCallback(
    (e: React.SyntheticEvent<HTMLFormElement>) => {
      e.preventDefault();

      const submittedFilters: SearchFilters = {
        category: filters.activeTab,
        categoryLabel: activeTabLabel,
        location: filters.locationQuery.trim() || "جميع المناطق في مصر",
        type: filters.propertyType || "جميع أنواع العقارات",
        budget: filters.budget || "مفتوحة",
      };

      onSearchSubmit?.(submittedFilters);
    },
    [
      filters.activeTab,
      activeTabLabel,
      filters.locationQuery,
      filters.propertyType,
      filters.budget,
      onSearchSubmit,
    ],
  );

  return (
    <div className="relative sm:absolute sm:left-1/2 sm:-translate-x-1/2 sm:-bottom-20 z-20 w-full max-w-285 mt-10 sm:mt-0 px-0 sm:px-6">
      <div className="bg-(--gold-light) rounded-2xl sm:rounded-xl ds-shadow-card border border-(--gold-light-active) px-5 sm:px-8 pt-5 pb-6 sm:pt-6 sm:pb-7">
        {/* Top Category Navigation Tabs */}
        <div
          role="tablist"
          aria-label="فئة البحث العقاري"
          className="flex flex-wrap items-center gap-6 sm:gap-11 pb-4 border-b border-(--gold-light-active)"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = filters.activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() =>
                  setFilters((prev) => ({
                    ...prev,
                    activeTab: tab.id,
                  }))
                }
                className={`relative pb-1 text-sm sm:text-[15px] font-bold ds-transition-fast cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--focus-ring-color) rounded-sm ${
                  isActive
                    ? "ds-text-primary"
                    : "ds-text-secondary hover:text-(--gold-dark)"
                }`}
              >
                {tab.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-4.25 right-0 left-0 h-[2.5px] ds-bg-primary rounded-full"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Search Controls Row */}
        <form
          onSubmit={handleSearch}
          role="search"
          aria-label="نموذج البحث عن عقار"
          className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-3.5 items-center"
        >
          {/* 1. Location Input Field */}
          <div className="md:col-span-5 relative flex items-center">
            <label htmlFor="hero-location-input" className="sr-only">
              المدينة، الحي أو المعلم المفضل
            </label>
            <MapPin
              className="w-5 h-5 ds-text-secondary absolute inset-e-4 pointer-events-none"
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <input
              id="hero-location-input"
              name="location"
              type="text"
              autoComplete="off"
              suppressHydrationWarning
              value={filters.locationQuery}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  locationQuery: e.target.value,
                }))
              }
              placeholder="المدينة، الحي أو المعلم المفضل..."
              className="w-full h-13 pe-11 ps-4 bg-(--gold-light)/80 hover:bg-(--gold-light-hover) focus:bg-card ds-text-primary placeholder:ds-text-secondary text-sm font-medium rounded-xl border ds-border-alt focus:ds-border-focus focus:outline-none focus:ring-2 focus:ring-(--gold-normal)/25 ds-transition-fast"
            />
          </div>

          {/* 2. Property Type Select Dropdown */}
          <SelectDroplist
            icon={
              <Building2
                className="w-5 h-5 ds-text-secondary absolute inset-e-4 pointer-events-none"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            }
            type="property"
            text="نوع العقار"
            options={PROPERTY_TYPES}
            currentValue={filters.propertyType}
            callback={(e) =>
              setFilters((prev) => ({
                ...prev,
                propertyType: e.target.value,
              }))
            }
          />

          {/* 3. Budget Select Dropdown */}
          <SelectDroplist
            type="budget"
            icon={
              <Banknote
                className="w-5 h-5 ds-text-secondary absolute inset-e-3.5 pointer-events-none"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            }
            text="الميزانية"
            options={BUDGET_RANGES}
            currentValue={filters.budget}
            callback={(e) =>
              setFilters((prev) => ({
                ...prev,
                budget: e.target.value,
              }))
            }
          />

          {/* 4. Search CTA Button */}
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full h-13 bg-primary hover:bg-primary-hover active:bg-(--gold-normal-active) active:scale-[0.99] text-primary-foreground font-bold text-sm sm:text-[15px] rounded-xl ds-shadow-sm ds-transition-fast flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--blue-darker)"
            >
              <Search
                className="w-4 h-4 text-primary-foreground"
                strokeWidth={2.2}
                aria-hidden="true"
              />
              <span>بحث</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
