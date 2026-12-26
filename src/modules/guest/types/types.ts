// Home page types
import { ElementType } from "react";
export type CategoryId = "buy" | "rent" | "commercial" | "projects";
import { StaticImageData } from "next/image";

export interface SearchFilters {
  category: CategoryId;
  categoryLabel: string;
  location: string;
  type: string;
  budget: string;
}

export interface RealEstateHeroProps {
  /** Optional callback for parent integration or Next.js router navigation */
  onSearchSubmit?: (filters: SearchFilters) => void;
  /** Optional override for the hero background image */
  heroImageUrl?: string;
}

export type FilterType = {
  activeTab: CategoryId;
  locationQuery: string;
  propertyType: string;
  budget: string;
};

// About page types
export interface AboutStatCardProps {
  value: string;
  label: string;
  className?: string;
}

// Contact Page Types
import type { ReactNode } from "react";

export type ContactInfoType = {
  id: string;
  title: string;
  subTitle: string;
  info: string;
  icon: ReactNode;
};
export type SearchPropType = {
  onSearchSubmit?: (filters: SearchFilters) => void;
  filters: FilterType;
  setFilters: React.Dispatch<React.SetStateAction<FilterType>>;
};

export interface CategoryTab {
  readonly id: CategoryId;
  readonly label: string;
}

export type UserJourneyKey = "choosingProperty" | "inspection" | "contracts";
export interface UserJourneyType {
  id: number;
  key: UserJourneyKey;
  icon: ElementType;
}
// Terms and Conditions page types
export type TermKey =
  | "acceptance"
  | "serviceNature"
  | "userAccount"
  | "intellectualProperty"
  | "acceptableUse"
  | "disclaimer"
  | "governingLaw"
  | "updates";

export interface TermItem {
  key: TermKey;
  number: string;
}

export interface TermCardProps {
  number: string;
  title: string;
  description: string;
  className?: string;
}

export interface TermsIntroNoticeProps {
  text: string;
  className?: string;
}

export interface TermsLegalCtaProps {
  title: string;
  subtitle: string;
  buttonLabel: string;
  className?: string;
}

// Our team section
export type TeamMemberCardProps = {
    name: string;
    image: StaticImageData;
    jop: string;
};

// Shared legal hero section (Privacy & Terms)
export interface PrivacyHeroSectionProps {
  title?: string;
  subtitle?: string;
  badge?: string;
  lastUpdated?: string;
  showBadge?: boolean;
  showLastUpdated?: boolean;
  className?: string;
}