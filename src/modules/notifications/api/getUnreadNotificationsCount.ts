import apiClient from "@/services/ApiClient";
import type { UnreadNotificationsCountResponse } from "../types/types";

export function getUnreadNotificationsCount() {
  return apiClient.get<UnreadNotificationsCountResponse>("/api/Notifications/unread-count");
}
