import type {
  LoginRequestDto,
  LoginResponseDto,
} from "@/modules/auth/types/login.types";
import apiClient from "@/services/ApiClient";

const AUTH_ENDPOINTS = {
  login: "/api/Auth/login",
} as const;

/** Submits user credentials to the Auth API and returns the session payload. */
export function loginUser(
  payload: LoginRequestDto,
): Promise<LoginResponseDto> {
  return apiClient.post<LoginResponseDto>(AUTH_ENDPOINTS.login, payload);
}
