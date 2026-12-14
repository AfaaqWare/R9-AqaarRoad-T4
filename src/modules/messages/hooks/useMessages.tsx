"use client";

import { useState, useMemo, useCallback } from "react";
import { INITIAL_CONVERSATIONS } from "../utils/data";
import type { ChatMessage, Conversation, UseMessagesResult } from "../types/types";

export function useMessages(): UseMessagesResult {
  const [conversations, setConversations] = useState<Conversation[]>(INITIAL_CONVERSATIONS);
  const [selectedChatId, setSelectedChatId] = useState<string>(INITIAL_CONVERSATIONS[0]?.id ?? "");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredConversations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return conversations;
    return conversations.filter(
      conv =>
        conv.name.toLowerCase().includes(query) || conv.lastMessage.toLowerCase().includes(query)
    );
  }, [conversations, searchQuery]);

  const activeConversation = useMemo(
    () => conversations.find(conv => conv.id === selectedChatId) ?? conversations[0],
    [conversations, selectedChatId]
  );

  const selectConversation = useCallback((id: string) => {
    setSelectedChatId(id);
    setConversations(prev =>
      prev.map(conv => (conv.id === id ? { ...conv, unreadCount: 0 } : conv))
    );
  }, []);

  const sendMessage = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || !activeConversation) return;

      const formattedTime = new Date().toLocaleTimeString("ar-EG", {
        hour: "2-digit",
        minute: "2-digit",
      });

      const newMessage: ChatMessage = {
        id: `msg-${Date.now()}`,
        sender: "me",
        text: trimmed,
        timestamp: formattedTime,
        isRead: false,
      };

      setConversations(prev =>
        prev.map(conv =>
          conv.id === activeConversation.id
            ? {
                ...conv,
                lastMessage: trimmed,
                timeLabel: "الآن",
                messages: [...conv.messages, newMessage],
              }
            : conv
        )
      );
    },
    [activeConversation]
  );

  return {
    conversations: filteredConversations,
    activeConversation,
    searchQuery,
    setSearchQuery,
    selectConversation,
    sendMessage,
  };
}
