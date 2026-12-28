import apiClient from "@/services/ApiClient";

export function markNotificationRead(notificationId: string) {
  return apiClient.post<void>(`/api/Notifications/${encodeURIComponent(notificationId)}/read`);
}
