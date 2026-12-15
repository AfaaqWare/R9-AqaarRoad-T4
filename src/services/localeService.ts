export type ApiLocale = "ar" | "en";

export function getApiLocale(): ApiLocale {
  if (typeof document === "undefined") return "ar";
  const cookie = document.cookie.split("; ").find((item) => item.startsWith("locale="));
  const value = cookie ? decodeURIComponent(cookie.slice("locale=".length)) : undefined;
  return value === "en" ? "en" : "ar";
}
