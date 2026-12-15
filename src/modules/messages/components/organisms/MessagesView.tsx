"use client";

import React, {
  useState,
  useMemo,
  useCallback,
  useRef,
  useEffect,
} from "react";
import {
  Search,
  Send,
  Camera,
  Smile,
  PlusCircle,
  Play,
  Pause,
  CheckCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
// import { ProfileAvatar } from "../../../components/atoms/ProfileAvatar";
// import { CURRENT_USER_PROFILE } from "../../../utils/data";
import {
  INITIAL_CONVERSATIONS,
  AUDIO_WAVEFORM_HEIGHT_CLASSES,
} from "../../utils/data";
// import type { ChatMessage, Conversation } from "../../../types/types";
import { ProfileAvatar } from "@/shared/components/atoms/ProfileAvatar";
import { ChatMessage, Conversation } from "../../types/types";
import { CURRENT_USER_PROFILE } from "@/shared/utils/data";

export function MessagesView() {
  const [conversations, setConversations] = useState<Conversation[]>(
    INITIAL_CONVERSATIONS,
  );
  const [selectedChatId, setSelectedChatId] = useState<string>("hashem");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [draftMessage, setDraftMessage] = useState<string>("");
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const filteredConversations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return conversations;
    return conversations.filter(
      (conv) =>
        conv.name.toLowerCase().includes(query) ||
        conv.lastMessage.toLowerCase().includes(query),
    );
  }, [conversations, searchQuery]);

  const activeConversation = useMemo(
    () =>
      conversations.find((conv) => conv.id === selectedChatId) ??
      conversations[0],
    [conversations, selectedChatId],
  );

  const handleSelectConversation = useCallback((id: string) => {
    setSelectedChatId(id);
    setConversations((prev) =>
      prev.map((conv) => (conv.id === id ? { ...conv, unreadCount: 0 } : conv)),
    );
  }, []);

  const handleSendMessage = useCallback(
    (e: React.SyntheticEvent<HTMLFormElement>) => {
      e.preventDefault();
      const text = draftMessage.trim();
      if (!text || !activeConversation) return;

      const formattedTime = new Date().toLocaleTimeString("ar-EG", {
        hour: "2-digit",
        minute: "2-digit",
      });

      const newMessage: ChatMessage = {
        id: `msg-${Date.now()}`,
        sender: "me",
        text,
        timestamp: formattedTime,
        isRead: false,
      };

      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === activeConversation.id
            ? {
                ...conv,
                lastMessage: text,
                timeLabel: "الآن",
                messages: [...conv.messages, newMessage],
              }
            : conv,
        ),
      );
      setDraftMessage("");
    },
    [draftMessage, activeConversation],
  );

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConversation?.messages.length]);

  const toggleAudioPlayback = useCallback((id: string) => {
    setPlayingAudioId((prev) => (prev === id ? null : id));
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Right Column in RTL: Conversations List */}
      <aside
        aria-label="قائمة المحادثات"
        className="lg:col-span-5 ds-bg border ds-border-muted rounded-2xl p-5 sm:p-6 flex flex-col min-h-144"
      >
        <div className="flex justify-end mb-6">
          <div className="relative w-full sm:w-68">
            <label htmlFor="chat-search-input" className="sr-only">
              بحث في المحادثات
            </label>
            <Search
              className="size-4 ds-text-secondary absolute inset-e-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={2}
              aria-hidden="true"
            />
            <input
              id="chat-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="بحث..."
              className="w-full h-10 pe-10 ps-4 ds-bg-primary-300 focus:ds-bg-card ds-text-primary placeholder:ds-text-secondary text-sm font-medium rounded-xl border ds-border-muted focus:ds-border-focus focus:outline-none focus:ring-2 focus:ring-ring/25 ds-transition-fast"
            />
          </div>
        </div>

        <div className="flex flex-col gap-3.5 overflow-y-auto">
          {filteredConversations.map((conv) => {
            const isSelected = conv.id === activeConversation?.id;

            return (
              <button
                key={conv.id}
                type="button"
                onClick={() => handleSelectConversation(conv.id)}
                className={cn(
                  "relative w-full text-start rounded-xl px-4 py-3.5 ds-transition-fast flex items-center justify-between gap-3 cursor-pointer border",
                  isSelected
                    ? "ds-bg-primary-200 ds-border-muted ds-shadow-sm"
                    : "ds-bg hover:bg-accent ds-border-muted",
                )}
              >
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-s-0 top-1.5 bottom-1.5 w-1 ds-bg-secondary rounded-e-full"
                  />
                )}

                <div className="flex items-center gap-3 min-w-0">
                  <ProfileAvatar
                    src={conv.avatarUrl}
                    initials={conv.initials}
                    alt={conv.name}
                    size="md"
                    isOnline={conv.isOnline}
                  />
                  <div className="min-w-0">
                    <p className="ds-text-primary text-sm font-extrabold truncate">
                      {conv.name}
                    </p>
                    <p className="ds-text-secondary text-xs font-medium truncate mt-1">
                      {conv.lastMessage}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-end justify-between shrink-0 gap-1.5">
                  <span className="ds-text-secondary-brand text-xs font-bold">
                    {conv.timeLabel}
                  </span>
                  {conv.unreadCount > 0 ? (
                    <span className="size-5 rounded-full ds-bg-primary text-secondary-foreground text-xs font-extrabold flex items-center justify-center">
                      {conv.unreadCount}
                    </span>
                  ) : (
                    <span className="h-5" aria-hidden="true" />
                  )}
                </div>
              </button>
            );
          })}

          {filteredConversations.length === 0 && (
            <p className="text-center text-sm ds-text-secondary py-10">
              لا توجد محادثات مطابقة لنتائج البحث.
            </p>
          )}
        </div>
      </aside>

      {/* Left Column in RTL: Active Chat Window */}
      <section
        aria-label="نافذة المحادثة"
        className="lg:col-span-7 ds-bg border ds-border-muted rounded-2xl p-4 sm:p-5 flex flex-col justify-between min-h-144"
      >
        <div className="ds-bg-primary-300 border ds-border-muted rounded-xl px-4 py-3 flex items-center justify-start gap-3">
          <ProfileAvatar
            src={activeConversation?.avatarUrl}
            initials={activeConversation?.initials}
            alt={activeConversation?.name || "المستخدم"}
            size="sm"
          />
          <h2 className="ds-text-secondary-brand text-sm sm:text-base font-extrabold">
            {activeConversation?.name}
          </h2>
        </div>

        <div className="flex-1 py-6 px-2 sm:px-4 flex flex-col gap-3.5 overflow-y-auto max-h-112">
          {activeConversation?.messages.map((msg) => {
            const isContact = msg.sender === "contact";

            return (
              <div
                key={msg.id}
                className={cn(
                  "flex flex-col",
                  isContact ? "items-start" : "items-end",
                )}
              >
                <div
                  className={cn(
                    "flex items-center gap-2.5 max-w-4/5 sm:max-w-3/4",
                    isContact ? "flex-row" : "flex-row-reverse",
                  )}
                >
                  <ProfileAvatar
                    src={
                      isContact
                        ? activeConversation.avatarUrl
                        : CURRENT_USER_PROFILE.avatarUrl
                    }
                    initials={
                      isContact
                        ? activeConversation.initials
                        : CURRENT_USER_PROFILE.initial
                    }
                    alt={
                      isContact
                        ? activeConversation.name
                        : CURRENT_USER_PROFILE.name
                    }
                    size="sm"
                  />

                  {msg.isAudio ? (
                    <div className="ds-bg-secondary text-secondary-foreground rounded-2xl rounded-ts-sm px-4 py-3 ds-shadow-sm flex items-center gap-3.5">
                      <div
                        className="flex items-center gap-0.5 h-7"
                        aria-hidden="true"
                      >
                        {AUDIO_WAVEFORM_HEIGHT_CLASSES.map(
                          (heightClass, idx) => (
                            <span
                              key={idx}
                              className={cn(
                                "w-0.5 rounded-full ds-transition-fast",
                                heightClass,
                                playingAudioId === msg.id && idx < 12
                                  ? "ds-bg-primary"
                                  : "ds-bg-card",
                              )}
                            />
                          ),
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleAudioPlayback(msg.id)}
                        aria-label={
                          playingAudioId === msg.id
                            ? "إيقاف الرسالة الصوتية"
                            : "تشغيل الرسالة الصوتية"
                        }
                        className="size-8 rounded-full ds-bg-card ds-text-secondary-brand flex items-center justify-center shrink-0 hover:bg-accent ds-transition-fast cursor-pointer"
                      >
                        {playingAudioId === msg.id ? (
                          <Pause className="size-3.5 fill-current" />
                        ) : (
                          <Play className="size-3.5 fill-current ms-0.5" />
                        )}
                      </button>
                    </div>
                  ) : (
                    <div
                      className={cn(
                        "px-4 py-2.5 text-xs sm:text-sm font-medium leading-relaxed",
                        isContact
                          ? "ds-bg-secondary text-secondary-foreground rounded-2xl rounded-ts-sm ds-shadow-sm"
                          : "ds-bg-primary-200 ds-text-secondary-brand border ds-border-muted rounded-2xl rounded-te-sm",
                      )}
                    >
                      {msg.text}
                    </div>
                  )}
                </div>

                {msg.timestamp && (
                  <div
                    className={cn(
                      "flex items-center gap-1.5 mt-1.5 text-xs font-semibold ds-text-secondary",
                      isContact ? "ps-12" : "pe-12",
                    )}
                  >
                    <CheckCheck
                      className="size-3.5 ds-text-secondary-brand"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                    <span dir="ltr">{msg.timestamp}</span>
                  </div>
                )}
              </div>
            );
          })}
          <div ref={chatEndRef} />
        </div>

        <form
          onSubmit={handleSendMessage}
          className="ds-bg-primary-200 border ds-border-muted rounded-2xl px-3.5 py-2 flex items-center gap-2.5"
        >
          <button
            type="button"
            aria-label="إضافة مرفق"
            className="ds-text-secondary-brand hover:ds-text-primary-brand p-1 ds-transition-fast cursor-pointer"
          >
            <PlusCircle className="size-5" strokeWidth={1.9} />
          </button>

          <label htmlFor="chat-message-input" className="sr-only">
            اكتب رسالتك هنا
          </label>
          <input
            id="chat-message-input"
            type="text"
            value={draftMessage}
            onChange={(e) => setDraftMessage(e.target.value)}
            placeholder="اكتب رسالتك هنا..."
            className="flex-1 bg-transparent ds-text-primary placeholder:ds-text-disabled text-xs sm:text-sm font-medium focus:outline-none px-1"
          />

          <div className="flex items-center gap-2 ds-text-secondary-brand">
            <button
              type="button"
              aria-label="إدراج رمز تعبيري"
              className="hover:ds-text-primary-brand p-1 ds-transition-fast cursor-pointer"
            >
              <Smile className="size-5" strokeWidth={1.8} />
            </button>
            <button
              type="button"
              aria-label="إرفاق صورة"
              className="hover:ds-text-primary-brand p-1 ds-transition-fast cursor-pointer"
            >
              <Camera className="size-5" strokeWidth={1.8} />
            </button>
          </div>

          <button
            type="submit"
            aria-label="إرسال الرسالة"
            className="size-9 rounded-full border ds-border-secondary ds-text-secondary-brand hover:ds-bg-secondary hover:text-secondary-foreground flex items-center justify-center ds-transition-fast shrink-0 cursor-pointer"
          >
            <Send className="size-4 -rotate-90" strokeWidth={2} />
          </button>
        </form>
      </section>
    </div>
  );
}
