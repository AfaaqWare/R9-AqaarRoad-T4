import { ListingPurpose, MeasurementUnit, RentPaymentPeriod } from "@/shared/types/properties.type";

export interface PhotoDropzoneProps {
  remainingSlots: number;
  onImagesReady: (files: File[]) => void;
}
export type UseImageSelectionOptions = PhotoDropzoneProps;

export interface PropertyDetailsValues {
  title: string;
  city: string;
  district: string;
  area: string;
  bedrooms: string;
  bathrooms: string;
  floor: string;
  finishing: string;
  features: string[];
  description: string;
}

// كل خطوة هتضيف حقولها هنا

export interface CreatePropertyRequestDto {
  title: string;
  description: string;
  propertyTypeId: string;
  purpose: ListingPurpose;
  price: number;
  currency: string;
  rentPeriod: RentPaymentPeriod | null;
  areaSize: number;
  areaUnit: MeasurementUnit;
  bedroomsCount: number | null;
  bathroomsCount: number | null;
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode: string | null;
  latitude: number | null;
  longitude: number | null;
}

export interface AddPropertyDraft {
  details: Partial<CreatePropertyRequestDto>;
  media: {
    imageIds: string[]; 
    videoUrl?: string;
  };
  propertyId?: string; 
  draftId?: string;
}

export interface PropertyPhoto {
  id: string;
  previewUrl: string;
}

export interface SortablePhotoTileProps {
  photo: PropertyPhoto;
  index: number;
  isPrimary: boolean;
  onRemove: (id: string) => void;
}

export interface UploadedPhotosGridProps extends PhotoDropzoneProps {
  photos: PropertyPhoto[];
  onRemove: (id: string) => void;
  onReorder: (activeId: string, overId: string) => void;
}

export type VideoUrlError = "invalid";

export interface StepNavigationProps {
  previousHref?: string;
  onNext: () => void;
  nextLabel?: string;
  isNextDisabled?: boolean;
}
export type PropertyDraft = Partial<PropertyDetailsValues>;
export type UsePhotosDndOptions = Pick<UploadedPhotosGridProps, "photos" | "onReorder">;