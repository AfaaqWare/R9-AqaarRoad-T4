import { isAxiosError } from "axios";
import type {
  AspNetProblemDetails,
  ParsedApiError,
} from "@/shared/types/api-error-response";
import { getApiErrorMessage } from "@/shared/utils/getApiErrorMessage";

/** Extracts field-level validation errors and a top-level message from an API error. */
export function parseApiError<TField extends string = string>(
  error: unknown,
  fallbackMessage: string,
  fieldMap: Partial<Record<string, TField>> = {},
): ParsedApiError<TField> {
  const fieldErrors: Partial<Record<TField, string>> = {};
  const unmappedMessages: string[] = [];

  if (isAxiosError<AspNetProblemDetails>(error)) {
    const data = error.response?.data;

    if (data?.errors && typeof data.errors === "object") {
      for (const [rawKey, rawValue] of Object.entries(data.errors)) {
        const message = Array.isArray(rawValue) ? rawValue.join(" ") : rawValue;
        if (typeof message !== "string" || !message.trim()) continue;

        const mappedField = fieldMap[rawKey.toLowerCase()];
        if (mappedField) {
          fieldErrors[mappedField] = message;
        } else {
          unmappedMessages.push(message);
        }
      }
    }

    const problemMessage =
      unmappedMessages.join(" ").trim() ||
      data?.detail?.trim() ||
      data?.title?.trim();

    if (problemMessage) {
      return { fieldErrors, formMessage: problemMessage };
    }

    if (Object.keys(fieldErrors).length > 0) {
      return { fieldErrors, formMessage: null };
    }
  }

  return {
    fieldErrors,
    formMessage: getApiErrorMessage(error, fallbackMessage),
  };
}
