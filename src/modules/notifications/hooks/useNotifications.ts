"use client";

import { useCallback, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getNotifications } from "../api/getNotifications";
import { markNotificationRead } from "../api/markNotificationRead";
import type { NotificationItem, NotificationsResponse } from "../types/types";

export const notificationQueryKeys = {
  all: ["notifications"] as const,
  list: (page: number, pageSize: number) => ["notifications", "list", page, pageSize] as const,
  detail: (notificationId: string) => ["notifications", "detail", notificationId] as const,
  unreadCount: ["notifications", "unread-count"] as const,
};

export function useNotifications(page = 1, pageSize = 20) {
  const queryClient = useQueryClient();
  const [readOverrides, setReadOverrides] = useState<Record<string, boolean>>({});
  const query = useApiQuery<NotificationsResponse>({
    queryKey: notificationQueryKeys.list(page, pageSize),
    queryFn: () => getNotifications(page, pageSize),
  });
  const readMutation = useApiMutation<string, void>({
    mutationFn: markNotificationRead,
    options: {
      onSuccess: async (_response, notificationId) => {
        setReadOverrides(previous => ({ ...previous, [notificationId]: true }));
        await queryClient.invalidateQueries({
          queryKey: notificationQueryKeys.all,
        });
      },
    },
  });

  const markAsRead = useCallback(
    (item: NotificationItem) => {
      if (!item.isRead) readMutation.mutate(item.id);
    },
    [readMutation]
  );

  const isRead = useCallback(
    (item: NotificationItem) => {
      return readOverrides[item.id] ?? item.isRead;
    },
    [readOverrides]
  );

  return {
    ...query,
    notifications: query.data?.items,
    pagination: query.data
      ? {
          page: query.data.page,
          pageSize: query.data.pageSize,
          totalCount: query.data.totalCount,
          totalPages: query.data.totalPages,
        }
      : undefined,
    isRead,
    markAsRead,
    isMarkingAsRead: readMutation.isPending,
    markAsReadError: readMutation.error,
  };
}
