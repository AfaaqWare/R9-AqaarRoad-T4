export interface PropertyClassification {
  propertyTypeId: string;
  propertyTypeName: string;
  isResidential: boolean;
  purpose: string;
}

export interface PropertyPricing {
  price: number;
  currency: string;
  rentPeriod: string | null;
}

export interface PropertyLocation {
  address: string | null;
  city: string;
  state: string;
  country: string;
  postalCode: string | null;
  latitude: number | null;
  longitude: number | null;
}

export interface PropertyListing {
  status: string;
  publishedAtUtc: string;
}

export interface PropertyMediaItem {
  id: string;
  type: string;
  url: string;
  contentType: string;
  sortOrder: number;
  isPrimary: boolean;
}

export interface PropertyDetailsResponse {
  id: string;
  sellerId: string;
  title: string;
  description: string | null;
  classification: PropertyClassification;
  pricing: PropertyPricing;
  areaSize: number;
  areaUnit: string;
  bedroomsCount: number;
  bathroomsCount: number;
  location: PropertyLocation;
  listing: PropertyListing;
  media: PropertyMediaItem[];
  isFavorited: boolean | null;
}

export interface PropertyDetailsPageProps {
  params: Promise<{ id: string }>;
}

export interface PropertyGalleryProps {
  media: PropertyMediaItem[];
  title: string;
  status: string;
}

export interface PropertySummaryCardProps {
  property: PropertyDetailsResponse;
}

export interface PropertyDetailsTabsProps {
  description: string | null;
}

export interface TabEmptyBoxProps {
  message: string;
}

export interface PropertyDetailsViewProps {
  id: string;
}
