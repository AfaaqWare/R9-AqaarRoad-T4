import { CategoryTab } from "../types/types";
import type { TermItem } from "@/modules/guest/types/types";

export const CATEGORY_TABS: readonly CategoryTab[] = [
  { id: "buy", label: "شراء" },
  { id: "rent", label: "إيجار" },
  { id: "commercial", label: "تجاري وإداري" },
  { id: "projects", label: "مشروعات جديدة" },
] as const;

export const PROPERTY_TYPES: string[] = [
  "شقة سكنية",
  "فيلا مستقلة",
  "توين هاوس / تاون هاوس",
  "دوبلكس / بنتهاوس",
  "مكتب إداري",
  "محل تجاري",
];

export const BUDGET_RANGES: string[] = [
  "أقل من ٢ مليون ج.م",
  "٢ - ٥ مليون ج.م",
  "٥ - ١٠ مليون ج.م",
  "١٠ - ٢٠ مليون ج.م",
  "أكثر من ٢٠ مليون ج.م",
];

// Terms and Conditions page data
export const TERMS_LIST: readonly TermItem[] = [
  { key: "acceptance", number: "01" },
  { key: "serviceNature", number: "02" },
  { key: "userAccount", number: "03" },
  { key: "intellectualProperty", number: "04" },
  { key: "acceptableUse", number: "05" },
  { key: "disclaimer", number: "06" },
  { key: "governingLaw", number: "07" },
  { key: "updates", number: "08" },
];
