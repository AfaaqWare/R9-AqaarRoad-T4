import { Suspense, type ReactNode } from "react";
import { AuthLayout } from "@/modules/auth/components/organisms/AuthLayout";
import { AuthLoadingScreen } from "@/modules/auth/components/atoms/AuthLoadingScreen";

export default function EntryLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<AuthLoadingScreen />}>
      <AuthLayout>{children}</AuthLayout>
    </Suspense>
  );
}
