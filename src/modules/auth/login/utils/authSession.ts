import type { LoginResponseDto } from "@/modules/auth/login/types/login.types";
import { TokenService } from "@/services/tokenService";

/** Persists the authenticated access token cookie after login. */
export function persistAuthSession(data: LoginResponseDto): void {
  const expiresDays =
    typeof data.refreshTokenExpiresInDays === "number" &&
    Number.isFinite(data.refreshTokenExpiresInDays)
      ? data.refreshTokenExpiresInDays
      : undefined;

  TokenService.setToken(data.token, expiresDays);
}

/** Clears the authenticated session token cookie. */
export function clearAuthSession(): void {
  TokenService.removeToken();
}
