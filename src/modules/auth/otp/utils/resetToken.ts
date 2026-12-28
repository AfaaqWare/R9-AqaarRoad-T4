const RESET_TOKEN_COOKIE = "resetPasswordToken";
const RESET_TOKEN_MAX_AGE_SECONDS = 900;

function setCookie(name: string, value: string, maxAgeSeconds: number): void {
  if (typeof document === "undefined") return;
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; Path=/; Max-Age=${maxAgeSeconds}; SameSite=Lax${secure}`;
}

export function setResetToken(token: string): void {
  setCookie(RESET_TOKEN_COOKIE, token, RESET_TOKEN_MAX_AGE_SECONDS);
}

export function getResetToken(): string | undefined {
  if (typeof document === "undefined") return undefined;
  const prefix = `${encodeURIComponent(RESET_TOKEN_COOKIE)}=`;
  const cookie = document.cookie
    .split("; ")
    .find((item) => item.startsWith(prefix));
  return cookie ? decodeURIComponent(cookie.slice(prefix.length)) : undefined;
}

export function removeResetToken(): void {
  if (typeof document === "undefined") return;
  document.cookie = `${encodeURIComponent(RESET_TOKEN_COOKIE)}=; Path=/; Max-Age=0; SameSite=Lax`;
}
