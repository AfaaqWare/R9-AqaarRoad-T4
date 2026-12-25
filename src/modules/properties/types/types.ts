import type { ListingPurpose } from "@/shared/types/types";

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

export interface PropertyTypeDto {
  id: string;
  name: string;
  isResidential: boolean;
}

export interface PropertyTypeOption {
  id: string;
  name: string;
  key: PropertyTypeKey | null;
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

export interface UseAddPropertyStep1Options {
  onNext?: (payload: AddPropertyStep1Payload) => void;
}

export interface OptionButtonProps {
  name: string;
  value: string;
  label: string;
  selected: boolean;
  onClick: () => void;
  className?: string;
}

export interface PropertyTypeCardProps {
  name: string;
  value: string;
  label: string;
  icon: string;
  selected: boolean;
  onClick: () => void;
  className?: string;
}

export interface AddPropertyStep1Props {
  onNext?: (payload: AddPropertyStep1Payload) => void;
}

export interface PropertyActionButtonProps {
  label: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
  showArrow?: boolean;
  className?: string;
}
