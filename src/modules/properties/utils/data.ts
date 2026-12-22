import type {
  PriceRangeOption,
  PropertyFilters,
  PropertyListingItem,
  SelectOption,
} from "../types/types";

export const PROPERTIES_PER_PAGE = 6;

export const INITIAL_PROPERTY_FILTERS: PropertyFilters = {
  city: "",
  projectStatus: "",
  developer: "",
  priceRange: "",
};

export const CITY_KEYS = [
  { value: "التجمع الخامس", labelKey: "cities.newCairo" },
  { value: "العاصمة الإدارية", labelKey: "cities.newCapital" },
  { value: "الشيخ زايد", labelKey: "cities.sheikhZayed" },
  { value: "الشروق", labelKey: "cities.shorouk" },
] as const;

export const STATUS_KEYS = [
  { value: "جاهز للسكن", labelKey: "statuses.readyToMove" },
  { value: "تحت الإنشاء", labelKey: "statuses.underConstruction" },
  { value: "إطلاق جديد", labelKey: "statuses.newLaunch" },
] as const;

export const DEVELOPER_KEYS = [
  { value: "إعمار مصر", labelKey: "developers.emaarMisr" },
  { value: "سوديك", labelKey: "developers.sodic" },
  { value: "طلعت مصطفى", labelKey: "developers.talaatMoustafa" },
  { value: "ماونتن فيو", labelKey: "developers.mountainView" },
] as const;

export const PRICE_RANGE_KEYS = [
  { value: "under-450k", labelKey: "priceRanges.under450k" },
  { value: "450k-700k", labelKey: "priceRanges.between450kAnd700k" },
  { value: "over-700k", labelKey: "priceRanges.over700k" },
] as const;

export const CITY_OPTIONS: SelectOption[] = [
  { value: "التجمع الخامس", label: "التجمع الخامس" },
  { value: "العاصمة الإدارية", label: "العاصمة الإدارية" },
  { value: "الشيخ زايد", label: "الشيخ زايد" },
  { value: "الشروق", label: "الشروق" },
];

export const PROJECT_STATUS_OPTIONS: SelectOption[] = [
  { value: "جاهز للسكن", label: "جاهز للسكن" },
  { value: "تحت الإنشاء", label: "تحت الإنشاء" },
  { value: "إطلاق جديد", label: "إطلاق جديد" },
];

export const DEVELOPER_OPTIONS: SelectOption[] = [
  { value: "إعمار مصر", label: "إعمار مصر" },
  { value: "سوديك", label: "سوديك" },
  { value: "طلعت مصطفى", label: "طلعت مصطفى" },
  { value: "ماونتن فيو", label: "ماونتن فيو" },
];

export const PRICE_RANGE_OPTIONS: PriceRangeOption[] = [
  { value: "under-450k", label: "أقل من 450,000 ج.م", max: 450000 },
  { value: "450k-700k", label: "450,000 - 700,000 ج.م", min: 450000, max: 700000 },
  { value: "over-700k", label: "أكثر من 700,000 ج.م", min: 700000 },
];

export const MOCK_PROPERTIES: PropertyListingItem[] = [
  {
    id: "ca21e7ae-d7b2-4940-812f-3c58437488e2",
    sellerId: "7d243ffe-7339-49e2-73bf-08df3d86f149",
    title: "شقة للبيع في مدينة نصر",
    purpose: "Sale",
    status: "Available",
    propertyType: "Apartment",
    price: 2500000,
    currency: "EGP",
    areaSize: 140,
    areaUnit: "SquareMeter",
    rentPeriod: null,
    bedroomsCount: 3,
    bathroomsCount: 2,
    primaryImage:
      "https://res.cloudinary.com/jyuvzzdu/image/upload/v1/property-media/ca21e7aed7b24940812f3c58437488e2/97a9ff9351be41868fdbfae7fa16406c.jpg",
    city: "Cairo",
    state: "Cairo",
    publishedAtUtc: "2026-11-10T09:51:51.68+00:00",
    isFavorited: false,
  },
  {
    id: "b1f2c3d4-1111-4000-8000-000000000002",
    sellerId: "7d243ffe-7339-49e2-73bf-08df3d86f149",
    title: "شقة مفروشة بالكامل في التجمع",
    purpose: "Rent",
    status: "Available",
    propertyType: "Apartment",
    price: 650000,
    currency: "EGP",
    areaSize: 320,
    areaUnit: "SquareMeter",
    rentPeriod: "Yearly",
    bedroomsCount: 5,
    bathroomsCount: 4,
    primaryImage: "/images/mock/property-1.jpg",
    city: "Cairo",
    state: "New Cairo",
    publishedAtUtc: "2026-12-19T14:30:00+00:00",
    isFavorited: true,
  },
  {
    id: "b1f2c3d4-1111-4000-8000-000000000003",
    sellerId: "7d243ffe-7339-49e2-73bf-08df3d86f150",
    title: "شقة حديثة في العاصمة الإدارية",
    purpose: "Rent",
    status: "UnderConstruction",
    propertyType: "Apartment",
    price: 520000,
    currency: "EGP",
    areaSize: 210,
    areaUnit: "SquareMeter",
    rentPeriod: "Yearly",
    bedroomsCount: 3,
    bathroomsCount: 2,
    primaryImage: "/images/mock/property-2.jpg",
    city: "Cairo",
    state: "New Administrative Capital",
    publishedAtUtc: "2026-12-18T09:15:00+00:00",
    isFavorited: false,
  },
  {
    id: "b1f2c3d4-1111-4000-8000-000000000004",
    sellerId: "7d243ffe-7339-49e2-73bf-08df3d86f151",
    title: "فيلا مستقلة بحديقة في الشيخ زايد",
    purpose: "Sale",
    status: "Available",
    propertyType: "Villa",
    price: 8200000,
    currency: "EGP",
    areaSize: 480,
    areaUnit: "SquareMeter",
    rentPeriod: null,
    bedroomsCount: 6,
    bathroomsCount: 5,
    primaryImage: "/images/mock/property-3.jpg",
    city: "Giza",
    state: "Sheikh Zayed",
    publishedAtUtc: "2026-12-17T16:45:00+00:00",
    isFavorited: true,
  },
  {
    id: "b1f2c3d4-1111-4000-8000-000000000005",
    sellerId: "7d243ffe-7339-49e2-73bf-08df3d86f152",
    title: "مكتب إداري متشطب بالتجمع الخامس",
    purpose: "Rent",
    status: "Available",
    propertyType: "Office",
    price: 350000,
    currency: "EGP",
    areaSize: 120,
    areaUnit: "SquareMeter",
    rentPeriod: "Monthly",
    bedroomsCount: 0,
    bathroomsCount: 2,
    primaryImage: "/images/mock/property-1.jpg",
    city: "Cairo",
    state: "New Cairo",
    publishedAtUtc: "2026-12-16T11:20:00+00:00",
    isFavorited: false,
  },
  {
    id: "b1f2c3d4-1111-4000-8000-000000000006",
    title: "شقة مودرن بفيو في الشروق",
    sellerId: "7d243ffe-7339-49e2-73bf-08df3d86f153",
    purpose: "Sale",
    status: "UnderConstruction",
    propertyType: "Apartment",
    price: 1950000,
    currency: "EGP",
    areaSize: 165,
    areaUnit: "SquareMeter",
    rentPeriod: null,
    bedroomsCount: 3,
    bathroomsCount: 2,
    primaryImage: "/images/mock/property-2.jpg",
    city: "Cairo",
    state: "El Shorouk",
    publishedAtUtc: "2026-12-15T12:00:00+00:00",
    isFavorited: false,
  },
];
