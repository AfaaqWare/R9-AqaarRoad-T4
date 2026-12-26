"use client";

import { useTranslations } from "next-intl";
import { ErrorState, LoadingState } from "@/core/ui-states";
import { OptionButton } from "@/modules/properties/add-property/components/atoms/OptionButton";
import { PropertyTypeCard } from "@/modules/properties/add-property/components/atoms/PropertyTypeCard";
import { useAddPropertyStep1 } from "@/modules/properties/add-property/hooks/useAddPropertyStep1";
import {
  DEFAULT_PROPERTY_TYPE_ICON,
  LISTING_PURPOSES,
  PROPERTY_CATEGORIES,
  PROPERTY_TYPE_ICONS,
} from "@/modules/properties/add-property/utils/data";
import { StepNavigation } from "@/modules/properties/components/molecules/StepNavigation";
import type { AddPropertyStep1Props } from "@/modules/properties/types/types";
import { Text } from "@/shared/components/atoms/Text";
import { Title } from "@/shared/components/atoms/Title";

// Renders Add Property Step 1 (listing purpose, category toggle, and property type cards).
export function AddPropertyStep1({ onNext }: AddPropertyStep1Props) {
  const t = useTranslations("properties.addProperty.step1");
  const {
    selectedPurpose,
    selectedCategory,
    selectedPropertyTypeId,
    filteredPropertyTypes,
    isLoadingTypes,
    isTypesError,
    refetchTypes,
    selectPurpose,
    selectCategory,
    selectPropertyType,
    getFieldError,
    onSubmit,
  } = useAddPropertyStep1({ onNext });

  const purposeError = getFieldError("purpose");
  const categoryError = getFieldError("category");
  const propertyTypeError = getFieldError("propertyTypeId");

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="mx-auto flex w-full max-w-[654px] flex-col gap-9"
    >
      {/* Listing Purpose */}
      <div className="flex flex-col gap-5 text-start">
        <div className="flex flex-col gap-2">
          <Title as="h2" size="md">
            {t("purposeTitle")}
          </Title>
          <Text size="xl" weight="semibold">
            {t("purposeSubtitle")}
          </Text>
        </div>

        <div
          role="radiogroup"
          aria-label={t("purposeTitle")}
          aria-invalid={purposeError ? true : undefined}
          aria-describedby={purposeError ? "purpose-error" : undefined}
          className="grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          {LISTING_PURPOSES.map((purpose) => (
            <OptionButton
              key={purpose}
              name="purpose"
              value={purpose}
              label={t(`purposes.${purpose}`)}
              selected={selectedPurpose === purpose}
              onClick={() => selectPurpose(purpose)}
            />
          ))}
        </div>

        {purposeError && (
          <p id="purpose-error" role="alert" className="text-start text-xs font-medium ds-text-error">
            {purposeError}
          </p>
        )}
      </div>

      {/* Category & Property Types */}
      <div className="flex flex-col gap-4 pt-2 text-start">
        <div className="flex flex-col gap-1.5">
          <Title as="h2" size="sm">
            {t("categoryTitle")}
          </Title>
          <Text size="md" weight="regular">
            {t("categorySubtitle")}
          </Text>
        </div>

        <div
          role="radiogroup"
          aria-label={t("categoryTitle")}
          aria-invalid={categoryError ? true : undefined}
          aria-describedby={categoryError ? "category-error" : undefined}
          className="grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          {PROPERTY_CATEGORIES.map((category) => (
            <OptionButton
              key={category}
              name="category"
              value={category}
              label={t(`categories.${category}`)}
              selected={selectedCategory === category}
              onClick={() => selectCategory(category)}
            />
          ))}
        </div>

        {categoryError && (
          <p id="category-error" role="alert" className="text-start text-xs font-medium ds-text-error">
            {categoryError}
          </p>
        )}

        {isLoadingTypes && (
          <LoadingState message={t("loadingTypes")} className="min-h-32" />
        )}

        {isTypesError && (
          <ErrorState
            message={t("typesLoadError")}
            onRetry={refetchTypes}
            className="min-h-40"
          />
        )}

        {!isLoadingTypes && !isTypesError && filteredPropertyTypes.length > 0 && (
          <div
            role="radiogroup"
            aria-label={t(`categories.${selectedCategory || "properties"}`)}
            aria-invalid={propertyTypeError ? true : undefined}
            aria-describedby={propertyTypeError ? "property-type-error" : undefined}
            className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-3 md:grid-cols-4"
          >
            {filteredPropertyTypes.map((item) => (
              <PropertyTypeCard
                key={item.id}
                name="propertyTypeId"
                value={item.id}
                label={item.key ? t(`types.${item.key}`) : item.name}
                icon={item.key ? PROPERTY_TYPE_ICONS[item.key] : DEFAULT_PROPERTY_TYPE_ICON}
                selected={selectedPropertyTypeId === item.id}
                onClick={() => selectPropertyType(item.id)}
              />
            ))}
          </div>
        )}

        {propertyTypeError && (
          <p id="property-type-error" role="alert" className="text-start text-xs font-medium ds-text-error">
            {propertyTypeError}
          </p>
        )}
      </div>

      {/* Next Button */}
      <StepNavigation onNext={onSubmit} />
    </form>
  );
}
