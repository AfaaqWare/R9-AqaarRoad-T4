import apiClient from "@/services/ApiClient";
import type { ConversationsResponse, GetConversationsParams } from "../types/types";

export function getConversationsApi({ page = 1, pageSize = 20 }: GetConversationsParams = {}) {
  return apiClient.get<ConversationsResponse>("/api/chat/conversations", {
    page,
    pageSize,
  });
}
