import type { VideoUrlError } from "@/modules/properties/types/addProperty.types";

export function getVideoUrlError(value: string): VideoUrlError | null {
  const trimmed = value.trim();
  if (!trimmed) return null;

  try {
    const { protocol } = new URL(trimmed);
    return protocol === "http:" || protocol === "https:" ? null : "invalid";
  } catch {
    return "invalid";
  }
}