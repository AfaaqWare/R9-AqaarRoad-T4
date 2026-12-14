import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ENV } from "@/config/env";
import { AuthGuardProps } from "../../modules/auth/types/types";

export async function AuthGuard({
  children,
  mode,
  loginPath = "/login",
  homePath = "/",
}: AuthGuardProps) {
  const cookieStore = await cookies();
  const isAuthenticated = Boolean(cookieStore.get(ENV.ACCESS_TOKEN_KEY)?.value);

  if (mode === "protected" && !isAuthenticated) {
    redirect(loginPath);
  }

  if (mode === "guest" && isAuthenticated) {
    redirect(homePath);
  }

  return <>{children}</>;
}
