"use client";

import { useState, useMemo, useCallback } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useGetConversations } from "./useGetConversations";
import type { Conversation, ConversationDto, UseMessagesResult } from "../types/types";
import { useGetProfile } from "@/shared/hooks/useGetProfile";

import { mapProfileDtoToSummary } from "@/shared/utils/profile";
import { mapConversationDtoToUi } from "../utils/mappers";

const DEFAULT_PAGE = 1;
const DEFAULT_PAGE_SIZE = 20;
const EMPTY_CONVERSATION_ITEMS: ConversationDto[] = [];

export function useMessages(): UseMessagesResult {
  const { data: profile } = useGetProfile();
  const t = useTranslations("messages");
  const locale = useLocale();
  const currentUser = useMemo(() => mapProfileDtoToSummary(profile), [profile]);
  const { data, isLoading, isError, refetch } = useGetConversations({
    page: DEFAULT_PAGE,
    pageSize: DEFAULT_PAGE_SIZE,
  });

  const [selectedChatId, setSelectedChatId] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const emptyMessageLabel = t("noMessagesYet");
  const items = data?.items ?? EMPTY_CONVERSATION_ITEMS;

  const conversations: Conversation[] = useMemo(
    () => items.map(item => mapConversationDtoToUi(item, locale, emptyMessageLabel)),
    [items, locale, emptyMessageLabel]
  );

  const filteredConversations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return conversations;

    return conversations.filter(
      conv =>
        conv.name.toLowerCase().includes(query) || conv.lastMessage.toLowerCase().includes(query)
    );
  }, [conversations, searchQuery]);

  const activeConversation = useMemo(
    () => conversations.find(conv => conv.id === selectedChatId) ?? conversations[0] ?? null,
    [conversations, selectedChatId]
  );

  const selectConversation = useCallback((id: string) => {
    setSelectedChatId(id);
  }, []);

  const sendMessage = useCallback(() => {
    // Wired in the next step via POST /api/chat/conversations/{conversationId}/messages.
  }, []);

  const handleRefetch = useCallback(() => {
    void refetch();
  }, [refetch]);

  return {
    currentUser: currentUser,
    conversations: filteredConversations,
    activeConversation,
    searchQuery,
    setSearchQuery,
    selectConversation,
    sendMessage,
    isLoading,
    isError,
    refetch: handleRefetch,
  };
}
