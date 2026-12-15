import axios from "axios";
import { ENV } from "@/config/env";
import { TokenService } from "@/services/tokenService";
import type {
  LoginResponseDto,
  ParsedAuthError,
  ValidationProblemDetails,
} from "../types/types";

const FIELD_NAME_MAP: Record<string, string> = {
  email: "email",
  password: "password",
  confirmpassword: "confirmPassword",
  username: "userName",
  firstname: "firstName",
  lastname: "lastName",
  phonenumber: "phoneNumber",
  nationalid: "nationalId",
  role: "role",
  token: "token",
  newpassword: "newPassword",
};

/**
 * Normalizes an Egyptian phone number and prefixes it with +20.
 * Strips spaces, dashes, leading +20, 20, or 0 before prefixing +20.
 */
export function formatEgyptianPhone(raw: string): string {
  const cleaned = raw.replace(/[\s\-()]/g, "");
  let digits = cleaned.replace(/^\+?20/, "");
  if (digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  return `+20${digits}`;
}

/**
 * Safely parses API response payloads, including text/plain JSON strings or empty bodies.
 */
export function parseAuthResponse<T>(data: unknown): T | null {
  if (data === null || data === undefined || data === "") {
    return null;
  }
  if (typeof data === "string") {
    const trimmed = data.trim();
    if (!trimmed) return null;
    try {
      return JSON.parse(trimmed) as T;
    } catch {
      return null;
    }
  }
  if (typeof data === "object") {
    return data as T;
  }
  return null;
}

function mapBackendFieldName(key: string): string {
  const normalized = key.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
  return FIELD_NAME_MAP[normalized] ?? key;
}

/**
 * Extracts field-level validation errors and a user-friendly fallback message
 * from Axios/ProblemDetails/ValidationProblemDetails errors.
 */
export function parseAuthError(
  error: unknown,
  fallbackMessage: string,
): ParsedAuthError {
  const fieldErrors: Record<string, string> = {};

  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    const rawData = error.response?.data;
    const parsed = parseAuthResponse<ValidationProblemDetails>(rawData);

    if (parsed?.errors && typeof parsed.errors === "object") {
      for (const [key, value] of Object.entries(parsed.errors)) {
        const mappedKey = mapBackendFieldName(key);
        if (Array.isArray(value) && value.length > 0) {
          fieldErrors[mappedKey] = String(value[0]);
        } else if (typeof value === "string" && value.trim()) {
          fieldErrors[mappedKey] = value;
        }
      }
    }

    const message =
      parsed?.detail ||
      parsed?.message ||
      parsed?.title ||
      (typeof rawData === "string" && rawData.trim() ? rawData.trim() : "") ||
      fallbackMessage;

    return { message, fieldErrors, status };
  }

  if (error instanceof Error && error.message) {
    return { message: error.message, fieldErrors };
  }

  return { message: fallbackMessage, fieldErrors };
}

/**
 * Persists access token and optional refresh token using project cookie conventions.
 */
export function persistAuthSession(data: LoginResponseDto): void {
  if (!data?.token) return;

  const minutes = Number(data.expiresInMinutes);
  const expiresDays =
    Number.isFinite(minutes) && minutes > 0 ? minutes / (60 * 24) : 1;

  TokenService.setToken(data.token, expiresDays);

  if (data.refreshToken && typeof document !== "undefined") {
    const refreshDays = Number(data.refreshTokenExpiresInDays);
    const days =
      Number.isFinite(refreshDays) && refreshDays > 0 ? refreshDays : 7;
    const expires = new Date(Date.now() + days * 86_400_000).toUTCString();
    const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
    document.cookie = `${encodeURIComponent(ENV.REFRESH_TOKEN_KEY)}=${encodeURIComponent(data.refreshToken)}; Expires=${expires}; Path=/; SameSite=Strict${secure}`;
  }
}

export function clearAuthSession(): void {
  TokenService.removeToken();
  if (typeof document !== "undefined") {
    document.cookie = `${encodeURIComponent(ENV.REFRESH_TOKEN_KEY)}=; Max-Age=0; Path=/; SameSite=Strict`;
  }
}
