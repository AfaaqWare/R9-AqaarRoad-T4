"use client";

import type { ComponentType, SVGProps } from "react";
import { useTranslations } from "next-intl";
import {
  ArrowLeftIcon,
  BriefcaseIcon,
  Building2Icon,
  BuildingIcon,
  CrownIcon,
  DoorOpenIcon,
  HomeIcon,
  HouseIcon,
  LandmarkIcon,
  LayersIcon,
  MapIcon,
  PalmtreeIcon,
  StoreIcon,
  WarehouseIcon,
} from "@/assets/icons/icons";
import { OptionButton } from "@/modules/properties/add-property/components/atoms/OptionButton";
import { PropertyTypeCard } from "@/modules/properties/add-property/components/atoms/PropertyTypeCard";
import { useAddPropertyStep1 } from "@/modules/properties/add-property/hooks/useAddPropertyStep1";
import {
  LISTING_PURPOSES,
  PROPERTY_CATEGORIES,
} from "@/modules/properties/add-property/utils/data";
import type {
  AddPropertyStep1Props,
  PropertyTypeKey,
} from "@/modules/properties/types/types";
import { Text } from "@/shared/components/atoms/Text";
import { Title } from "@/shared/components/atoms/Title";
import { Button } from "@/shared/components/ui/button";

const PROPERTY_TYPE_ICONS: Record<
  PropertyTypeKey,
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  apartment: Building2Icon,
  villa: HomeIcon,
  townhouse: HouseIcon,
  twinHouse: BuildingIcon,
  duplex: LayersIcon,
  penthouse: CrownIcon,
  chalet: PalmtreeIcon,
  house: WarehouseIcon,
  studio: DoorOpenIcon,
  land: MapIcon,
  office: BriefcaseIcon,
  shop: StoreIcon,
  commercial: LandmarkIcon,
};

// Renders Add Property Step 1 (listing purpose, category toggle, and property type cards).
export function AddPropertyStep1({ onNext }: AddPropertyStep1Props) {
  const t = useTranslations("properties.addProperty.step1");
  const {
    selectedPurpose,
    selectedCategory,
    selectedPropertyTypeId,
    filteredPropertyTypes,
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

        {filteredPropertyTypes.length > 0 && (
          <div
            role="radiogroup"
            aria-label={t(`categories.${selectedCategory || "properties"}`)}
            className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-3 md:grid-cols-4"
          >
            {filteredPropertyTypes.map((item) => (
              <PropertyTypeCard
                key={item.id}
                label={t(`types.${item.key}`)}
                icon={PROPERTY_TYPE_ICONS[item.key]}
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
        <Button
          type="submit"
          variant="secondary"
          className="group/next h-[48px] min-w-[142px] gap-0 rounded-(--radius-control) border ds-border-primary ds-bg-blue-dark px-8 py-3 text-base leading-6 font-bold text-white drop-shadow-[0_4px_2px_rgba(0,0,0,0.25)] transition-all duration-300 ease-out hover:border-(--blue-dark) hover:bg-(--gold-dark-hover)"
        >
          <span>{t("nextButton")}</span>
          <ArrowLeftIcon
            className="ms-2.5 size-5 shrink-0 transition-all duration-300 ease-out group-hover/next:ms-0 group-hover/next:w-0 group-hover/next:-translate-x-2 group-hover/next:opacity-0 ltr:rotate-180 ltr:group-hover/next:translate-x-2"
            aria-hidden="true"
          />
        </Button>
      </div>
    </form>
  );
}
