import apiClient from "@/services/ApiClient";
import type { UserProfileDto } from "@/shared/types/types";

/** Fetches the authenticated user's profile from GET /api/Auth/profile. */
export async function getMyProfileApi(): Promise<UserProfileDto> {
  return apiClient.get<UserProfileDto>("/api/Auth/profile");
}
