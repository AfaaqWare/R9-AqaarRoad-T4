"use client";

import { useCallback, useState } from "react";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getNotifications } from "../api/getNotifications";
import type { NotificationItem } from "../types/types";

export function useNotifications() {
  const [unreadOverrides, setUnreadOverrides] = useState<Record<string, boolean>>(
    {},
  );
  const query = useApiQuery<NotificationItem[]>({
    queryKey: ["notifications", 1, 20],
    queryFn: getNotifications,
  });

  const toggleRead = useCallback((item: NotificationItem) => {
    setUnreadOverrides((previous) => ({
      ...previous,
      [item.id]: !(previous[item.id] ?? item.isUnread),
    }));
  }, []);

  return {
    ...query,
    notifications: query.data,
    isUnread: (item: NotificationItem) =>
      unreadOverrides[item.id] ?? item.isUnread,
    toggleRead,
  };
}
