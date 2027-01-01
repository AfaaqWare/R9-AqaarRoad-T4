"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useTranslations } from "next-intl";
import { ProfileAvatar } from "@/shared/components/atoms/ProfileAvatar";
import { Title } from "@/shared/components/atoms/Title";
import { useMessages } from "../../hooks/useMessages";
import { ConversationList } from "../molecules/ConversationList";
import { MessageBubble } from "../molecules/MessageBubble";
import { MessageComposer } from "../molecules/MessageComposer";
import { ErrorState, LoadingState } from "@/core/ui-states";

export function MessagesView() {
  const t = useTranslations("messages");

  const {
    currentUser,
    conversations,
    activeConversation,
    searchQuery,
    setSearchQuery,
    selectConversation,
    sendMessage,
    isLoading,
    isError,
    refetch,
  } = useMessages();

  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);
  const messageCount = activeConversation?.messages.length ?? 0;

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container || messageCount === 0) return;

    container.scrollTo({
      top: container.scrollHeight,
      behavior: "smooth",
    });
  }, [activeConversation?.id, messageCount]);

  const handleSelectConversation = useCallback(
    (id: string) => {
      setPlayingAudioId(null);
      selectConversation(id);
    },
    [selectConversation]
  );

  const toggleAudioPlayback = useCallback((id: string) => {
    setPlayingAudioId(prev => (prev === id ? null : id));
  }, []);
  if (isLoading) return <LoadingState />;
  if (isError) return <ErrorState onRetry={refetch} />;
  return (
    <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
      <ConversationList
        conversations={conversations}
        activeConversationId={activeConversation?.id}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectConversation={handleSelectConversation}
      />

      <section
        aria-label={t("chatWindowAriaLabel")}
        className="ds-bg ds-border-muted flex min-h-144 flex-col justify-between rounded-2xl border p-4 sm:p-5 lg:col-span-7"
      >
        <div className="ds-bg-primary-300 ds-border-muted flex items-center justify-start gap-3 rounded-xl border px-4 py-3">
          <ProfileAvatar
            src={activeConversation?.avatarUrl}
            initials={activeConversation?.initials}
            alt={activeConversation?.name || t("defaultUserAlt")}
            size="sm"
          />
          <Title
            as="h2"
            size="xs"
            className="ds-text-secondary-brand text-sm font-extrabold sm:text-base"
          >
            {activeConversation?.name}
          </Title>
        </div>

        <div className="flex max-h-112 flex-1 flex-col gap-3.5 overflow-y-auto px-2 py-6 sm:px-4">
          {activeConversation?.messages.map(msg => (
            <MessageBubble
              key={msg.id}
              message={msg}
              contact={activeConversation}
              currentUser={currentUser}
              isPlayingAudio={playingAudioId === msg.id}
              onToggleAudio={toggleAudioPlayback}
            />
          ))}
        </div>

        <MessageComposer onSendMessage={sendMessage} disabled={!activeConversation} />
      </section>
    </div>
  );
}
