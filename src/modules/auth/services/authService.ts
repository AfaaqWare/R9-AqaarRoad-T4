import apiClient from "@/services/ApiClient";
import type {
  ForgotPasswordRequestDto,
  LoginRequestDto,
  LoginResponseDto,
  LogoutRequestDto,
  RefreshTokenRequestDto,
  RegisterRequestDto,
  RegisterResponseDto,
  ResetPasswordRequestDto,
} from "../types/types";
import { parseAuthResponse } from "../utils/authHelpers";

const AUTH_BASE_URL = "https://afaqrealestate-api.runasp.net";

const JSON_CONFIG = {
  baseURL: AUTH_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
} as const;

export const authService = {
  async login(payload: LoginRequestDto): Promise<LoginResponseDto> {
    const raw = await apiClient.post<unknown>(
      "/api/Auth/login",
      payload,
      JSON_CONFIG,
    );
    const parsed = parseAuthResponse<LoginResponseDto>(raw);
    if (!parsed?.token) {
      throw new Error("Invalid login response");
    }
    return parsed;
  },

  async register(payload: RegisterRequestDto): Promise<RegisterResponseDto> {
    const raw = await apiClient.post<unknown>(
      "/api/Auth/register",
      payload,
      JSON_CONFIG,
    );
    const parsed = parseAuthResponse<RegisterResponseDto>(raw);
    return (
      parsed ?? {
        userId: "",
        email: payload.email,
        message: "",
      }
    );
  },

  async forgetPassword(payload: ForgotPasswordRequestDto): Promise<void> {
    await apiClient.post<unknown>(
      "/api/Auth/forget-password",
      payload,
      JSON_CONFIG,
    );
  },

  async resetPassword(payload: ResetPasswordRequestDto): Promise<void> {
    await apiClient.post<unknown>(
      "/api/Auth/reset-password",
      payload,
      JSON_CONFIG,
    );
  },

  async getRegistrationRoles(): Promise<string[]> {
    try {
      const raw = await apiClient.get<unknown>(
        "/api/Auth/registration-roles",
        undefined,
        JSON_CONFIG,
      );
      const parsed = parseAuthResponse<unknown>(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed
          .map((item) =>
            typeof item === "string"
              ? item
              : typeof item === "object" && item !== null && "name" in item
                ? String((item as { name: unknown }).name)
                : "",
          )
          .filter(Boolean);
      }
      return ["Buyer"];
    } catch {
      return ["Buyer"];
    }
  },

  async refresh(payload: RefreshTokenRequestDto): Promise<LoginResponseDto> {
    const raw = await apiClient.post<unknown>(
      "/api/Auth/refresh",
      payload,
      JSON_CONFIG,
    );
    const parsed = parseAuthResponse<LoginResponseDto>(raw);
    if (!parsed?.token) {
      throw new Error("Invalid refresh response");
    }
    return parsed;
  },

  async logout(payload?: LogoutRequestDto): Promise<void> {
    await apiClient.post<unknown>(
      "/api/Auth/logout",
      payload ?? {},
      JSON_CONFIG,
    );
  },
};
