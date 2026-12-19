import { Suspense, type ReactNode } from "react";
// import { AuthGuard } from "@/modules/auth/components/organisms/AuthGuard";
import { AuthLoadingScreen } from "@/modules/auth/components/atoms/AuthLoadingScreen";
import { AuthGuard } from "@/shared/guards/AuthGaurd";

export default function UserProtectedLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<AuthLoadingScreen />}>
      {/* <AuthGuard mode="protected" loginPath="/login"> */}
        {children}
      {/* </AuthGuard> */}
    </Suspense>
  );
}
