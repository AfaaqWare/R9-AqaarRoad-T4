"use client";

import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getUnreadNotificationsCount } from "../api/getUnreadNotificationsCount";
import { notificationQueryKeys } from "./useNotifications";

export function useUnreadNotificationsCount() {
  const query = useApiQuery({
    queryKey: notificationQueryKeys.unreadCount,
    queryFn: getUnreadNotificationsCount,
  });

  const unreadCount =
    typeof query.data === "number"
      ? query.data
      : query.data && "unreadCount" in query.data
        ? query.data.unreadCount
        : (query.data?.count ?? 0);

  return { ...query, unreadCount };
}
