import apiClient from "@/services/ApiClient";
import type { NotificationItem } from "../types/types";

export function getNotifications(): Promise<NotificationItem[]> {
  return apiClient.get<NotificationItem[]>("/api/Notifications", {
    page: 1,
    pageSize: 20,
  });
}
