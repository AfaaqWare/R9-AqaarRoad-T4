import type { StaticImageData } from "next/image";
import type { ComponentProps, ComponentType, ReactNode, SVGProps } from "react";
import type { VariantProps } from "class-variance-authority";
import type { sectionHeaderVariants } from "../components/molecules/SectionHeader";

export interface NavItem {
  id: number;
  title: string;
  link: string;
}
export type TextElement = "p" | "span" | "div";

export type UserProfileSummary = {
  name: string;
  initial: string;
  verifiedLabel: string;
  avatarUrl: string;
};

// Property

export interface PropertyBase {
  title: string;
  purpose: string;
  status: string;
  propertyType: string;
  price: number;
  currency: string;
  areaSize: number;
  bedroomsCount: number;
  bathroomsCount: number;
  primaryImage: string | null;
  city: string;
  state: string;
  publishedAtUtc: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export type PricePeriod = "sale" | "monthly" | "yearly";

export interface AddFavoriteResponse {
  propertyId: string;
  favoritedAtUtc: string;
}

export type PropertySpecProps = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
};

// EmptyState
export type EmptyStateVariant = "default" | "bordered";

export type EmptyStateProps = {
  variant?: EmptyStateVariant;
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  title?: string;
  message?: string;
  action?: ReactNode;
  className?: string;
};

export type PropertyCardProps = Omit<ComponentProps<"div">, "children" | "property"> & {
  property: PropertyCardData;
  href: string;
  onFavoriteToggle?: (propertyId: string) => void;
  imageSizes?: string;
};

export interface PropertyCardData {
  id: string;
  title: string;
  price: number;
  currency: string;
  areaSize: number;
  bedroomsCount: number;
  bathroomsCount: number;
  primaryImage: string | null;
  state: string;
  purpose?: string;
  isFavorited?: boolean;
}

export type ListProps<T> = ComponentProps<"ul"> & {
  items: readonly T[];
  renderItem: (item: T, index: number) => ReactNode;
  getKey: (item: T) => string | number;
};
export type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export type SectionHeaderProps = Omit<ComponentProps<"div">, "title"> &
  VariantProps<typeof sectionHeaderVariants> & {
    title: string;
    titleId?: string;
    titleAs?: "h1" | "h2" | "h3";
    badge?: string;
    description?: string;
  };

export interface PageHeroSectionProps {
  title: string;
  subtitle: string;
  badge?: string;
  lastUpdated?: string;
  image?: StaticImageData | string;
  className?: string;
}

export type PropertySortDirection = "asc" | "desc";
export interface PropertiesQueryParams {
  Page?: number;
  PageSize?: number;
  Search?: string;
  MinPrice?: number;
  MaxPrice?: number;
  MinArea?: number;
  MaxArea?: number;
  Country?: string;
  State?: string;
  City?: string;
  PropertyTypeId?: string;
  Purpose?: string;
  SortBy?: string;
  SortDirection?: PropertySortDirection;
}

export type SelectFieldVariant = "default" | "filter";

export interface SelectFieldProps<T extends string = string> {
  id: string;
  label: string;
  value: T | "";
  placeholder: string;
  options: readonly FilterOption<T>[];
  onChange: (value: T | "") => void;
  variant?: SelectFieldVariant;
  className?: string;
}
export interface PropertySummary {
  id: string;
  title: string;
  purpose: string;
  status: string;
  propertyType: string;
  price: number;
  currency: string;
  areaSize: number;
  areaUnit: string | null;
  rentPeriod: string | null;
  bedroomsCount: number | null;
  bathroomsCount: number | null;
  primaryImage: string | null;
  city: string;
  state: string;
  publishedAtUtc: string | null;
  isFavorited: boolean | null;
}

export interface PropertiesResponse {
  items: PropertySummary[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export type FilterOption<T extends string = string> = {
  value: T;
  label: string;
};
export interface UserProfileDto {
  id: string;
  userName: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string | null;
  nationalId?: string | null;
  role?: string;
  emailConfirmed?: boolean;
  profileImageUrl?: string | null;
  profileImageStorageKey?: string | null;
}
