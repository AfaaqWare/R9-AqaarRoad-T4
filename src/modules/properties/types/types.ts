import type { ComponentType, SVGProps } from "react";

export type ListingPurpose = "Sale" | "Rent";

export type PropertyCategory = "properties" | "projects";

export type PropertyTypeKey =
  | "apartment"
  | "villa"
  | "townhouse"
  | "twinHouse"
  | "duplex"
  | "penthouse"
  | "chalet"
  | "house"
  | "studio"
  | "land"
  | "office"
  | "shop"
  | "commercial";

export interface PropertyTypeOption {
  id: string;
  key: PropertyTypeKey;
  category: PropertyCategory;
}

export interface AddPropertyStep1FormValues {
  purpose: ListingPurpose | "";
  category: PropertyCategory | "";
  propertyTypeId: string;
}

/** Step 1 fields sent to POST /api/Properties (excludes client-only category). */
export interface AddPropertyStep1Payload {
  purpose: ListingPurpose;
  propertyTypeId: string;
}

export type AddPropertyStep1ValidationKey =
  | "purposeRequired"
  | "categoryRequired"
  | "propertyTypeRequired";

export type AddPropertyStep1ValidationTranslator = (
  key: AddPropertyStep1ValidationKey,
) => string;

export interface UseAddPropertyStep1Options {
  onNext?: (payload: AddPropertyStep1Payload) => void;
}

export interface OptionButtonProps {
  label: string;
  selected: boolean;
  onClick: () => void;
  className?: string;
}

export interface PropertyTypeCardProps {
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  selected: boolean;
  onClick: () => void;
  className?: string;
}

export interface AddPropertyStep1Props {
  onNext?: (payload: AddPropertyStep1Payload) => void;
}
