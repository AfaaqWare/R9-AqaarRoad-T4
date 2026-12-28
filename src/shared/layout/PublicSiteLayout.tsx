import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { ENV } from "@/config/env";
import Navbar from "@/shared/components/organisms/Navbar";
import Footer from "@/shared/components/organisms/Footer";

export async function PublicSiteLayout({ children }: { children: ReactNode }) {
  const cookieStore = await cookies();
  const isAuthenticated = Boolean(cookieStore.get(ENV.ACCESS_TOKEN_KEY)?.value);

  return (
    <>
      <Navbar isAuthenticated={isAuthenticated} />
      {children}
      <Footer />
    </>
  );
}
