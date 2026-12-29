import type { UserProfileDto } from "@/modules/appointments/types/types";
import apiClient from "@/services/ApiClient";

/** Fetches the authenticated user's profile from GET /api/Auth/profile. */
export async function getMyProfileApi(): Promise<UserProfileDto> {
  return apiClient.get<UserProfileDto>("/api/Auth/profile");
}
