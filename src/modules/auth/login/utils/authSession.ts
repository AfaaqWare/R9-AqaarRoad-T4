import { ENV } from "@/config/env";
import type { LoginResponseDto } from "@/modules/auth/types/login.types";
import { TokenService } from "@/services/tokenService";

const MINUTES_PER_DAY = 1440;
const MS_PER_DAY = 86_400_000;

function setRefreshTokenCookie(token: string, expiresDays = 1): void {
  if (typeof document === "undefined") return;
  const expires = new Date(Date.now() + expiresDays * MS_PER_DAY).toUTCString();
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  document.cookie = `${encodeURIComponent(ENV.REFRESH_TOKEN_KEY)}=${encodeURIComponent(token)}; Expires=${expires}; Path=/; SameSite=Strict${secure}`;
}

function removeRefreshTokenCookie(): void {
  if (typeof document === "undefined") return;
  document.cookie = `${encodeURIComponent(ENV.REFRESH_TOKEN_KEY)}=; Max-Age=0; Path=/; SameSite=Strict`;
}

/** Reads the persisted refresh token from cookies, if present. */
export function getRefreshToken(): string | undefined {
  if (typeof document === "undefined") return undefined;
  const prefix = `${encodeURIComponent(ENV.REFRESH_TOKEN_KEY)}=`;
  const value = document.cookie
    .split("; ")
    .find((cookie) => cookie.startsWith(prefix));
  return value ? decodeURIComponent(value.slice(prefix.length)) : undefined;
}

/** Persists the authenticated access and refresh token cookies after login. */
export function persistAuthSession(data: LoginResponseDto): void {
  const accessExpiresDays =
    typeof data.expiresInMinutes === "number" &&
    Number.isFinite(data.expiresInMinutes) &&
    data.expiresInMinutes > 0
      ? data.expiresInMinutes / MINUTES_PER_DAY
      : undefined;

  TokenService.setToken(data.token, accessExpiresDays);

  if (data.refreshToken) {
    const parsedRefreshDays =
      typeof data.refreshTokenExpiresInDays === "number"
        ? data.refreshTokenExpiresInDays
        : typeof data.refreshTokenExpiresInDays === "string"
          ? Number(data.refreshTokenExpiresInDays)
          : undefined;

    const refreshExpiresDays =
      typeof parsedRefreshDays === "number" &&
      Number.isFinite(parsedRefreshDays) &&
      parsedRefreshDays > 0
        ? parsedRefreshDays
        : undefined;

    setRefreshTokenCookie(data.refreshToken, refreshExpiresDays);
  }
}

/** Clears both access and refresh token cookies. */
export function clearAuthSession(): void {
  TokenService.removeToken();
  removeRefreshTokenCookie();
}
