import type { UserRole } from "@/modules/auth/types/auth.types";

export const ROLE_OPTIONS: readonly {
  value: UserRole;
  labelKey: UserRole;
}[] = [
  { value: "buyer", labelKey: "buyer" },
  { value: "seller", labelKey: "seller" },
];
