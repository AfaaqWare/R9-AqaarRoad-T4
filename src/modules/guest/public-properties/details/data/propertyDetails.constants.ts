import { Maximize2, BedDouble, Bath, Building2, Tag } from "lucide-react";

export const PROPERTY_DETAILS_TABS = [
  { id: "about", labelKey: "tabs.about" },
  { id: "unitTypes", labelKey: "tabs.unitTypes" },
  { id: "paymentPlans", labelKey: "tabs.paymentPlans" },
  { id: "features", labelKey: "tabs.features" },
] as const;

export const FALLBACK_PROPERTY_IMAGE = "/images/property-fallback.webp";

export const PROPERTY_SPECS_CONFIG = [
  { key: "area", icon: Maximize2, labelKey: "specs.area" },
  { key: "bedrooms", icon: BedDouble, labelKey: "specs.bedrooms" },
  { key: "bathrooms", icon: Bath, labelKey: "specs.bathrooms" },
  { key: "type", icon: Building2, labelKey: "specs.propertyType" },
  { key: "purpose", icon: Tag, labelKey: "specs.purpose" },
] as const;
