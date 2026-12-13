import { Suspense, type ReactNode } from "react";
import { AuthLoadingScreen } from "@/modules/auth/components/atoms/AuthLoadingScreen";
import { AuthGuard } from "@/shared/guards/AuthGaurd";

export default function AuthRouteLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<AuthLoadingScreen />}>
      <AuthGuard mode="guest" homePath="/">
        {children}
      </AuthGuard>
    </Suspense>
  );
}
