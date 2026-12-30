import type { PropertyDetailsValues } from "@/modules/properties/types/addProperty.types";

export const CITIES = ["cairo", "giza", "alexandria", "newCairo"] as const; 
export const FINISHING = ["superLux", "hotel", "none", "half", "full"] as const;
export const FEATURES = [
  "garage",
  "garden",
  "security",
  "centralAc",
  "balcony",
  "pool",
  "elevator",
  "internet",
] as const;

export const DETAILS_DEFAULTS: PropertyDetailsValues = {
  title: "",
  city: "",
  district: "",
  area: "",
  bedrooms: "",
  bathrooms: "",
  floor: "",
  finishing: "",
  features: [],
  description: "",
};