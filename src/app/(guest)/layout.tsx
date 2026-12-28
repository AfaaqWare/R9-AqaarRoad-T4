import type { ReactNode } from "react";
import { PublicSiteLayout } from "@/shared/layout/PublicSiteLayout";

export default function GuestLayout({ children }: { children: ReactNode }) {
  return <PublicSiteLayout>{children}</PublicSiteLayout>;
}
