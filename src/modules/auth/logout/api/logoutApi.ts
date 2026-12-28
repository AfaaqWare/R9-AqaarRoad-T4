import apiClient from "@/services/ApiClient";
import type { LogoutRequestDto } from "@/modules/auth/logout/types/logout.types";

const AUTH_ENDPOINTS = {
  logout: "/api/Auth/logout",
} as const;

/** Invalidates the current refresh token on the Auth API. */
export function logoutUser(payload: LogoutRequestDto): Promise<void> {
  return apiClient.post<void>(AUTH_ENDPOINTS.logout, payload);
}
