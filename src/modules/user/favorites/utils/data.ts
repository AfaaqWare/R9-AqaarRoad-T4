import type { FavoritesFilter } from "@/modules/user/types/types"

export const FAVORITES_FILTERS = [
  "all",
  "apartment",
  "villa",
  "office",
] as const satisfies readonly FavoritesFilter[]

import type { Property } from "@/shared/types/types"


export const FAVORITES_MOCK: Property[] = [
  {
    id: "1",
    title: "شقة مودرن بفيو في الشروق",
    type: "apartment",
    imageUrl: "/images/mock/property-1.jpg",
    location: { area: "الشروق", city: "القاهرة" },
    price: 650000,
    pricePeriod: "yearly",
    bedrooms:5,
    bathrooms:4,
    areaSqm:320,
    isVerified: true,
    isFavorite: true,
  },
  {
    id: "2",
    title: "شقة مفروشة بالكامل في التجمع",
    type: "apartment",
    imageUrl: "/images/mock/property-2.jpg",
    location: { area: "التجمع الخامس", city: "القاهرة" },
    price: 400000,
    pricePeriod: "yearly",
    bedrooms: 5,
    bathrooms: 4,
    areaSqm: 320,
    isVerified: true,
    isFavorite: true,
  },
  {
    id: "3",
    title: "فيلا في الشيخ زايد",
    type: "villa",
    imageUrl: "/images/mock/property-3.jpg",
    location: { area: "الشيخ زايد", city: "الجيزة" },
    price: 7800000,
    pricePeriod: "sale",
    bedrooms: 6,
    bathrooms: 5,
    areaSqm: 450,
    isVerified: false,
    isFavorite: true,
  },
]