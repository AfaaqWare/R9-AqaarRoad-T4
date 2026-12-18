import { ENV } from "@/config/env";

function readCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const value = document.cookie.split("; ").find((cookie) => cookie.startsWith(`${encodeURIComponent(name)}=`));
  return value ? decodeURIComponent(value.slice(value.indexOf("=") + 1)) : undefined;
}

export const TokenService = {
  setToken(token: string, expiresDays = 1): void {
    if (typeof document === "undefined") return;
    const expires = new Date(Date.now() + expiresDays * 86_400_000).toUTCString();
    const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
    document.cookie = `${encodeURIComponent(ENV.ACCESS_TOKEN_KEY)}=${encodeURIComponent(token)}; Expires=${expires}; Path=/; SameSite=Strict${secure}`;
  },
  getToken(): string | undefined {
    return readCookie(ENV.ACCESS_TOKEN_KEY);
  },
  removeToken(): void {
    if (typeof document !== "undefined") document.cookie = `${encodeURIComponent(ENV.ACCESS_TOKEN_KEY)}=; Max-Age=0; Path=/; SameSite=Strict`;
  },
  hasToken(): boolean {
    return Boolean(readCookie(ENV.ACCESS_TOKEN_KEY));
  },
};
