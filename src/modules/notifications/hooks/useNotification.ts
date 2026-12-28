"use client";

import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getNotification } from "../api/getNotification";
import { notificationQueryKeys } from "./useNotifications";

export function useNotification(notificationId: string) {
  return useApiQuery({
    queryKey: notificationQueryKeys.detail(notificationId),
    queryFn: () => getNotification(notificationId),
    options: { enabled: Boolean(notificationId) },
  });
}
