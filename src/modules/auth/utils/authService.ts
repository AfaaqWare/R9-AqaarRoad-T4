import { isAxiosError } from "axios";
import apiClient from "@/services/ApiClient";
import { getApiErrorMessage } from "@/shared/utils/getApiErrorMessage";
import type {
  AspNetProblemDetails,
  ParsedRegisterError,
  RegisterFormValues,
  RegisterRequestDto,
  RegisterResponseDto,
} from "@/modules/auth/types/auth.types";

const AUTH_ENDPOINTS = {
  register: "/api/Auth/register",
} as const;

// Maps case-insensitive ASP.NET Core DTO keys to client form field names.
const REGISTER_FIELD_MAP: Record<string, keyof RegisterFormValues> = {
  username: "userName",
  email: "email",
  password: "password",
  confirmpassword: "confirmPassword",
  firstname: "firstName",
  lastname: "lastName",
  phonenumber: "phoneNumber",
  nationalid: "nationalId",
  role: "role",
};

/** Submits a new user registration request to the Auth API. */
export function registerUser(
  payload: RegisterRequestDto,
): Promise<RegisterResponseDto> {
  return apiClient.post<RegisterResponseDto>(AUTH_ENDPOINTS.register, payload);
}

/** Extracts field-level validation errors and a top-level message from an API error. */
export function parseRegisterApiError(
  error: unknown,
  fallbackMessage: string,
): ParsedRegisterError {
  const fieldErrors: Partial<Record<keyof RegisterFormValues, string>> = {};
  const unmappedMessages: string[] = [];

  if (isAxiosError<AspNetProblemDetails>(error)) {
    const data = error.response?.data;

    if (data?.errors && typeof data.errors === "object") {
      for (const [rawKey, rawValue] of Object.entries(data.errors)) {
        const message = Array.isArray(rawValue) ? rawValue.join(" ") : rawValue;
        if (typeof message !== "string" || !message.trim()) continue;

        const mappedField = REGISTER_FIELD_MAP[rawKey.toLowerCase()];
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
