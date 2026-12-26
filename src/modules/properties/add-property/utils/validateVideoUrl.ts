import type { VideoUrlError } from "@/modules/properties/types/addProperty.types";

export function getVideoUrlError(value: string): VideoUrlError | null {
  const trimmed = value.trim();
  if (!trimmed) return null;

  try {
    const { protocol, hostname } = new URL(trimmed);
    const hasDomain = hostname.includes(".") && !hostname.startsWith(".") && !hostname.endsWith(".");
    return protocol === "https:" && hasDomain ? null : "invalid";
  } catch {
    return "invalid";
  }
}