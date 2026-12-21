import { Suspense, type ReactNode } from "react";
import { AuthLoadingScreen } from "@/modules/auth/components/atoms/AuthLoadingScreen";
import { AuthGuard } from "@/shared/guards/AuthGaurd";
import { PublicSiteLayout } from "@/shared/layout/PublicSiteLayout";

export default function UserProtectedLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<AuthLoadingScreen />}>
      <PublicSiteLayout>
        {/* <AuthGuard mode="protected" loginPath="/login"> */}
          {children}
        {/* </AuthGuard> */}
      </PublicSiteLayout>
    </Suspense>
  );
}
