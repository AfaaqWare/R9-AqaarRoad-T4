import apiClient from "@/services/ApiClient";
import type { NotificationDetail } from "../types/types";

export function getNotification(notificationId: string) {
  return apiClient.get<NotificationDetail>(
    `/api/Notifications/${encodeURIComponent(notificationId)}`
  );
}
