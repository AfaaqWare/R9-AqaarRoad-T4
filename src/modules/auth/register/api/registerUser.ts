import apiClient from "@/services/ApiClient";
import type {
  RegisterRequestDto,
  RegisterResponseDto,
} from "@/modules/auth/types/auth.types";

const AUTH_ENDPOINTS = {
  register: "/api/Auth/register",
} as const;

/** Submits a new user registration request to the Auth API. */
export function registerUser(
  payload: RegisterRequestDto,
): Promise<RegisterResponseDto> {
  return apiClient.post<RegisterResponseDto>(AUTH_ENDPOINTS.register, payload);
}
