import { isAxiosError } from "axios";
import type { ApiErrorResponse } from "@/shared/types/api-error-response";

export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (isAxiosError<ApiErrorResponse>(error)) {
    const data = error.response?.data;
    const message = data?.message ?? data?.error;
    if (Array.isArray(message)) return message.join(" ");
    if (typeof message === "string" && message.trim()) return message;
    return fallback;
  }
  return error instanceof Error && error.message ? error.message : fallback;
}
