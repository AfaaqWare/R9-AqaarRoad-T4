"use client";

import { useTranslations } from "next-intl";
import { OptionButton } from "@/modules/properties/add-property/components/atoms/OptionButton";
import { PropertyTypeCard } from "@/modules/properties/add-property/components/atoms/PropertyTypeCard";
import { useAddPropertyStep1 } from "@/modules/properties/add-property/hooks/useAddPropertyStep1";
import {
  DEFAULT_PROPERTY_TYPE_ICON,
  LISTING_PURPOSES,
  PROPERTY_CATEGORIES,
  PROPERTY_TYPE_ICONS,
} from "@/modules/properties/add-property/utils/data";
import { PropertyActionButton } from "@/modules/properties/components/atoms/PropertyActionButton";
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
          <Title as="h2" className="text-[24px] leading-[30px] font-bold ds-text-blue-dark-hover">
            {t("purposeTitle")}
          </Title>
          <Text className="text-[18px] leading-[28px] font-semibold ds-text-description sm:text-[20px] sm:leading-[30px]">
            {t("purposeSubtitle")}
          </Text>
        </div>

        <div
          role="radiogroup"
          aria-label={t("purposeTitle")}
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
          <p role="alert" className="text-start text-xs font-medium ds-text-error">
            {purposeError}
          </p>
        )}
      </div>

      {/* Category & Property Types */}
      <div className="flex flex-col gap-4 pt-2 text-start">
        <div className="flex flex-col gap-1.5">
          <Title as="h2" className="text-[20px] leading-[28px] font-bold ds-text-blue-dark-hover">
            {t("categoryTitle")}
          </Title>
          <Text className="text-[16px] leading-[22px] font-normal ds-text-description">
            {t("categorySubtitle")}
          </Text>
        </div>

        <div
          role="radiogroup"
          aria-label={t("categoryTitle")}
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
          <p role="alert" className="text-start text-xs font-medium ds-text-error">
            {categoryError}
          </p>
        )}

        {isLoadingTypes && (
          <Text className="pt-2 text-sm ds-text-description">
            {t("loadingTypes")}
          </Text>
        )}

        {isTypesError && (
          <p role="alert" className="pt-2 text-start text-xs font-medium ds-text-error">
            {t("typesLoadError")}
          </p>
        )}

        {!isLoadingTypes && !isTypesError && filteredPropertyTypes.length > 0 && (
          <div
            role="radiogroup"
            aria-label={t(`categories.${selectedCategory || "properties"}`)}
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
          <p role="alert" className="text-start text-xs font-medium ds-text-error">
            {propertyTypeError}
          </p>
        )}
      </div>

      {/* Next Button */}
      <div className="flex justify-end pt-2">
        <PropertyActionButton type="submit" label={t("nextButton")} />
      </div>
    </form>
  );
}
