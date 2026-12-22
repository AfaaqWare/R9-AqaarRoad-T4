import type { PaginatedResponse, PropertyCardData } from "@/shared/types/types";

export interface ListPropertiesParams {
  page?: number;
  pageSize?: number;
}

export interface PropertyImageItem {
  url?: string | null;
  imageUrl?: string | null;
  src?: string | null;
  isPrimary?: boolean;
}

export interface RawPropertyItem {
  id: string;
  title?: string;
  price?: number;
  currency?: string;
  areaSize?: number;
  bedroomsCount?: number;
  bathroomsCount?: number;
  primaryImage?: string | null;
  imageUrl?: string | null;
  coverImage?: string | null;
  images?: Array<string | PropertyImageItem> | null;
  state?: string;
  city?: string;
  isFavorited?: boolean;
  isVerified?: boolean;
  purpose?: string;
}

export type ListPropertiesResponse =
  | PaginatedResponse<RawPropertyItem>
  | { data: RawPropertyItem[] }
  | RawPropertyItem[];

export const FALLBACK_PROPERTY_IMAGE =
  "/images/properities/luke-van-zyl-koH7IVuwRLw-unsplash.jpg";


function normalizeImageUrl(value?: string | null): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function extractImageFromArray(
  images?: Array<string | PropertyImageItem> | null,
): string | null {
  if (!Array.isArray(images) || images.length === 0) return null;

  const primaryObj = images.find(
    (img): img is PropertyImageItem =>
      typeof img === "object" && img !== null && Boolean(img.isPrimary),
  );

  const candidates: Array<string | null | undefined> = [
    primaryObj?.url,
    primaryObj?.imageUrl,
    primaryObj?.src,
    ...images.flatMap((img) =>
      typeof img === "string"
        ? [img]
        : [img?.url, img?.imageUrl, img?.src],
    ),
  ];

  for (const candidate of candidates) {
    const normalized = normalizeImageUrl(candidate);
    if (normalized) return normalized;
  }

  return null;
}

export function resolvePropertyImage(item: RawPropertyItem): string {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "") ?? "";
  const resolved =
    normalizeImageUrl(item.primaryImage) ??
    normalizeImageUrl(item.imageUrl) ??
    normalizeImageUrl(item.coverImage) ??
    extractImageFromArray(item.images);

  if (!resolved) return FALLBACK_PROPERTY_IMAGE;
  if (/^(https?:\/\/|data:|blob:|\/)/i.test(resolved)) return resolved;
  return baseUrl ? `${baseUrl}/${resolved.replace(/^\/+/, "")}` : FALLBACK_PROPERTY_IMAGE;
}

export function mapPropertyToCardData(item: RawPropertyItem): PropertyCardData {
  return {
    id: item.id,
    title: item.title ?? "",
    price: item.price ?? 0,
    currency: item.currency ?? "EGP",
    areaSize: item.areaSize ?? 0,
    bedroomsCount: item.bedroomsCount ?? 0,
    bathroomsCount: item.bathroomsCount ?? 0,
    primaryImage: resolvePropertyImage(item),
    state: item.state ?? item.city ?? "",
    isFavorited: Boolean(item.isFavorited),
  };
}
