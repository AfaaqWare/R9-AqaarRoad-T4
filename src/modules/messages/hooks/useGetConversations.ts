"use client";

import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getConversationsApi } from "../api/getConversationsApi";
import type { ConversationsResponse, GetConversationsParams } from "../types/types";

export const messageQueryKeys = {
  all: ["messages"] as const,
  conversations: (page: number, pageSize: number) =>
    ["messages", "conversations", page, pageSize] as const,
  thread: (conversationId: string, page: number, pageSize: number) =>
    ["messages", "thread", conversationId, page, pageSize] as const,
  unreadCount: ["messages", "unread-count"] as const,
};

export function useGetConversations({ page = 1, pageSize = 20 }: GetConversationsParams = {}) {
  return useApiQuery<ConversationsResponse>({
    queryKey: messageQueryKeys.conversations(page, pageSize),
    queryFn: () => getConversationsApi({ page, pageSize }),
  });
}
