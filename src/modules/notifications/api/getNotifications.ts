import apiClient from "@/services/ApiClient";
import type { NotificationsResponse } from "../types/types";

export function getNotifications(page = 1, pageSize = 20) {
  return apiClient.get<NotificationsResponse>("/api/Notifications", {
    page,
    pageSize,
  });
}
