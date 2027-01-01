import apiClient from "@/services/ApiClient";
import type { UserProfileDto } from "@/shared/types/types";

const PROFILE_ENDPOINT = "/api/Auth/profile";

export function getProfileApi(): Promise<UserProfileDto> {
  return apiClient.get<UserProfileDto>(PROFILE_ENDPOINT);
}
