// "use client";

// import React, { useState, useMemo, useCallback, useRef, useEffect } from "react";
// import { useLocale, useTranslations } from "next-intl";
// import { Search, Send, Camera, Smile, PlusCircle, Play, Pause, CheckCheck } from "lucide-react";
// import { cn } from "@/lib/utils";
// import { INITIAL_CONVERSATIONS, AUDIO_WAVEFORM_HEIGHT_CLASSES } from "../../utils/data";
// import { ProfileAvatar } from "@/shared/components/atoms/ProfileAvatar";
// import { ChatMessage, Conversation } from "../../types/types";
// import { CURRENT_USER_PROFILE } from "@/shared/utils/data";

// export function MessagesView() {
//   const t = useTranslations("messages");
//   const tProfile = useTranslations("profile");
//   const locale = useLocale();

//   const [conversations, setConversations] = useState<Conversation[]>(INITIAL_CONVERSATIONS);
//   const [selectedChatId, setSelectedChatId] = useState<string>("hashem");
//   const [searchQuery, setSearchQuery] = useState<string>("");
//   const [draftMessage, setDraftMessage] = useState<string>("");
//   const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);

//   const chatEndRef = useRef<HTMLDivElement | null>(null);

//   // Translate initial conversations & messages while preserving newly sent messages
//   const localizedConversations = useMemo(() => {
//     return conversations.map(conv => {
//       const baseKey = `conversations.${conv.id}`;
//       const name = t.has(`${baseKey}.name`) ? t(`${baseKey}.name`) : conv.name;
//       const initials = t.has(`${baseKey}.initials`) ? t(`${baseKey}.initials`) : conv.initials;
//       const timeLabel =
//         conv.timeLabel === "__now__"
//           ? t("now")
//           : t.has(`${baseKey}.timeLabel`)
//             ? t(`${baseKey}.timeLabel`)
//             : conv.timeLabel;

//       const localizedMessages = conv.messages.map(msg => {
//         const msgKey = `${baseKey}.messages.${msg.id}`;
//         return {
//           ...msg,
//           text: msg.text && t.has(msgKey) ? t(msgKey) : msg.text,
//         };
//       });

//       const lastMsgObj = localizedMessages[localizedMessages.length - 1];
//       const lastMessage =
//         lastMsgObj?.text ??
//         (t.has(`${baseKey}.lastMessage`) ? t(`${baseKey}.lastMessage`) : conv.lastMessage);

//       return {
//         ...conv,
//         name,
//         initials,
//         timeLabel,
//         lastMessage,
//         messages: localizedMessages,
//       };
//     });
//   }, [conversations, t]);

//   const filteredConversations = useMemo(() => {
//     const query = searchQuery.trim().toLowerCase();
//     if (!query) return localizedConversations;
//     return localizedConversations.filter(
//       conv =>
//         conv.name.toLowerCase().includes(query) || conv.lastMessage.toLowerCase().includes(query)
//     );
//   }, [localizedConversations, searchQuery]);

//   const activeConversation = useMemo(
//     () =>
//       localizedConversations.find(conv => conv.id === selectedChatId) ?? localizedConversations[0],
//     [localizedConversations, selectedChatId]
//   );

//   const handleSelectConversation = useCallback((id: string) => {
//     setSelectedChatId(id);
//     setConversations(prev =>
//       prev.map(conv => (conv.id === id ? { ...conv, unreadCount: 0 } : conv))
//     );
//   }, []);

//   const handleSendMessage = useCallback(
//     (e: React.SyntheticEvent<HTMLFormElement>) => {
//       e.preventDefault();
//       const text = draftMessage.trim();
//       if (!text || !activeConversation) return;

//       const formattedTime = new Date().toLocaleTimeString(locale === "ar" ? "ar-EG" : "en-US", {
//         hour: "2-digit",
//         minute: "2-digit",
//       });

//       const newMessage: ChatMessage = {
//         id: `msg-${Date.now()}`,
//         sender: "me",
//         text,
//         timestamp: formattedTime,
//         isRead: false,
//       };

//       setConversations(prev =>
//         prev.map(conv =>
//           conv.id === activeConversation.id
//             ? {
//                 ...conv,
//                 lastMessage: text,
//                 timeLabel: "__now__",
//                 messages: [...conv.messages, newMessage],
//               }
//             : conv
//         )
//       );
//       setDraftMessage("");
//     },
//     [draftMessage, activeConversation, locale]
//   );

//   useEffect(() => {
//     chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [activeConversation?.messages.length]);

//   const toggleAudioPlayback = useCallback((id: string) => {
//     setPlayingAudioId(prev => (prev === id ? null : id));
//   }, []);

//   const currentUserName = tProfile.has("userName")
//     ? tProfile("userName")
//     : CURRENT_USER_PROFILE.name;
//   const currentUserInitial = tProfile.has("userInitial")
//     ? tProfile("userInitial")
//     : CURRENT_USER_PROFILE.initial;

//   return (
//     <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
//       {/* Conversations List */}
//       <aside
//         aria-label={t("conversationsListAriaLabel")}
//         className="ds-bg ds-border-muted flex min-h-144 flex-col rounded-2xl border p-5 sm:p-6 lg:col-span-5"
//       >
//         <div className="mb-6 flex justify-end">
//           <div className="relative w-full sm:w-68">
//             <label htmlFor="chat-search-input" className="sr-only">
//               {t("searchLabel")}
//             </label>
//             <Search
//               className="ds-text-secondary pointer-events-none absolute inset-e-3.5 top-1/2 size-4 -translate-y-1/2"
//               strokeWidth={2}
//               aria-hidden="true"
//             />
//             <input
//               id="chat-search-input"
//               type="text"
//               value={searchQuery}
//               onChange={e => setSearchQuery(e.target.value)}
//               placeholder={t("searchPlaceholder")}
//               className="ds-bg-primary-300 focus:ds-bg-card ds-text-primary placeholder:ds-text-secondary ds-border-muted focus:ds-border-focus focus:ring-ring/25 ds-transition-fast h-10 w-full rounded-xl border ps-4 pe-10 text-sm font-medium focus:ring-2 focus:outline-none"
//             />
//           </div>
//         </div>

//         <div className="flex flex-col gap-3.5 overflow-y-auto">
//           {filteredConversations.map(conv => {
//             const isSelected = conv.id === activeConversation?.id;

//             return (
//               <button
//                 key={conv.id}
//                 type="button"
//                 onClick={() => handleSelectConversation(conv.id)}
//                 className={cn(
//                   "ds-transition-fast relative flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-start",
//                   isSelected
//                     ? "ds-bg-primary-200 ds-border-muted ds-shadow-sm"
//                     : "ds-bg hover:bg-accent ds-border-muted"
//                 )}
//               >
//                 {isSelected && (
//                   <span
//                     aria-hidden="true"
//                     className="ds-bg-secondary absolute inset-s-0 top-1.5 bottom-1.5 w-1 rounded-s-full"
//                   />
//                 )}

//                 <div className="flex min-w-0 items-center gap-3">
//                   <ProfileAvatar
//                     src={conv.avatarUrl}
//                     initials={conv.initials}
//                     alt={conv.name}
//                     size="md"
//                     isOnline={conv.isOnline}
//                   />
//                   <div className="min-w-0">
//                     <p className="ds-text-primary truncate text-sm font-extrabold">{conv.name}</p>
//                     <p className="ds-text-secondary mt-1 truncate text-xs font-medium">
//                       {conv.lastMessage}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex shrink-0 flex-col items-end justify-between gap-1.5">
//                   <span className="ds-text-secondary-brand text-xs font-bold">
//                     {conv.timeLabel}
//                   </span>
//                   {conv.unreadCount > 0 ? (
//                     <span className="ds-bg-primary text-secondary-foreground flex size-5 items-center justify-center rounded-full text-xs font-extrabold">
//                       {conv.unreadCount}
//                     </span>
//                   ) : (
//                     <span className="h-5" aria-hidden="true" />
//                   )}
//                 </div>
//               </button>
//             );
//           })}

//           {filteredConversations.length === 0 && (
//             <p className="ds-text-secondary py-10 text-center text-sm">{t("noResults")}</p>
//           )}
//         </div>
//       </aside>

//       {/* Active Chat Window */}
//       <section
//         aria-label={t("chatWindowAriaLabel")}
//         className="ds-bg ds-border-muted flex min-h-144 flex-col justify-between rounded-2xl border p-4 sm:p-5 lg:col-span-7"
//       >
//         <div className="ds-bg-primary-300 ds-border-muted flex items-center justify-start gap-3 rounded-xl border px-4 py-3">
//           <ProfileAvatar
//             src={activeConversation?.avatarUrl}
//             initials={activeConversation?.initials}
//             alt={activeConversation?.name || t("defaultUserAlt")}
//             size="sm"
//           />
//           <h2 className="ds-text-secondary-brand text-sm font-extrabold sm:text-base">
//             {activeConversation?.name}
//           </h2>
//         </div>

//         <div className="flex max-h-112 flex-1 flex-col gap-3.5 overflow-y-auto px-2 py-6 sm:px-4">
//           {activeConversation?.messages.map(msg => {
//             const isContact = msg.sender === "contact";

//             return (
//               <div
//                 key={msg.id}
//                 className={cn("flex flex-col", isContact ? "items-start" : "items-end")}
//               >
//                 <div
//                   className={cn(
//                     "flex max-w-4/5 items-center gap-2.5 sm:max-w-3/4",
//                     isContact ? "flex-row" : "flex-row-reverse"
//                   )}
//                 >
//                   <ProfileAvatar
//                     src={isContact ? activeConversation.avatarUrl : CURRENT_USER_PROFILE.avatarUrl}
//                     initials={isContact ? activeConversation.initials : currentUserInitial}
//                     alt={isContact ? activeConversation.name : currentUserName}
//                     size="sm"
//                   />

//                   {msg.isAudio ? (
//                     <div className="ds-bg-secondary text-secondary-foreground rounded-ts-sm ds-shadow-sm flex items-center gap-3.5 rounded-2xl px-4 py-3">
//                       <div className="flex h-7 items-center gap-0.5" aria-hidden="true">
//                         {AUDIO_WAVEFORM_HEIGHT_CLASSES.map((heightClass, idx) => (
//                           <span
//                             key={idx}
//                             className={cn(
//                               "ds-transition-fast w-0.5 rounded-full",
//                               heightClass,
//                               playingAudioId === msg.id && idx < 12 ? "ds-bg-primary" : "ds-bg-card"
//                             )}
//                           />
//                         ))}
//                       </div>

//                       <button
//                         type="button"
//                         onClick={() => toggleAudioPlayback(msg.id)}
//                         aria-label={
//                           playingAudioId === msg.id
//                             ? t("pauseAudioAriaLabel")
//                             : t("playAudioAriaLabel")
//                         }
//                         className="ds-bg-card ds-text-secondary-brand hover:bg-accent ds-transition-fast flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full"
//                       >
//                         {playingAudioId === msg.id ? (
//                           <Pause className="size-3.5 fill-current" />
//                         ) : (
//                           <Play className="ms-0.5 size-3.5 fill-current" />
//                         )}
//                       </button>
//                     </div>
//                   ) : (
//                     <div
//                       className={cn(
//                         "px-4 py-2.5 text-xs leading-relaxed font-medium sm:text-sm",
//                         isContact
//                           ? "ds-bg-secondary text-secondary-foreground rounded-ts-sm ds-shadow-sm rounded-2xl"
//                           : "ds-bg-primary-200 ds-text-secondary-brand ds-border-muted rounded-te-sm rounded-2xl border"
//                       )}
//                     >
//                       {msg.text}
//                     </div>
//                   )}
//                 </div>

//                 {msg.timestamp && (
//                   <div
//                     className={cn(
//                       "ds-text-secondary mt-1.5 flex items-center gap-1.5 text-xs font-semibold",
//                       isContact ? "ps-12" : "pe-12"
//                     )}
//                   >
//                     <CheckCheck
//                       className="ds-text-secondary-brand size-3.5"
//                       strokeWidth={2.2}
//                       aria-hidden="true"
//                     />
//                     <span dir="ltr">{msg.timestamp}</span>
//                   </div>
//                 )}
//               </div>
//             );
//           })}
//           <div ref={chatEndRef} />
//         </div>

//         <form
//           onSubmit={handleSendMessage}
//           className="ds-bg-primary-200 ds-border-muted flex items-center gap-2.5 rounded-2xl border px-3.5 py-2"
//         >
//           <button
//             type="button"
//             aria-label={t("addAttachmentAriaLabel")}
//             className="ds-text-secondary-brand hover:ds-text-primary-brand ds-transition-fast cursor-pointer p-1"
//           >
//             <PlusCircle className="size-5" strokeWidth={1.9} />
//           </button>

//           <label htmlFor="chat-message-input" className="sr-only">
//             {t("messageInputLabel")}
//           </label>
//           <input
//             id="chat-message-input"
//             type="text"
//             value={draftMessage}
//             onChange={e => setDraftMessage(e.target.value)}
//             placeholder={t("messageInputPlaceholder")}
//             className="ds-text-primary placeholder:ds-text-disabled flex-1 bg-transparent px-1 text-xs font-medium focus:outline-none sm:text-sm"
//           />

//           <div className="ds-text-secondary-brand flex items-center gap-2">
//             <button
//               type="button"
//               aria-label={t("insertEmojiAriaLabel")}
//               className="hover:ds-text-primary-brand ds-transition-fast cursor-pointer p-1"
//             >
//               <Smile className="size-5" strokeWidth={1.8} />
//             </button>
//             <button
//               type="button"
//               aria-label={t("attachImageAriaLabel")}
//               className="hover:ds-text-primary-brand ds-transition-fast cursor-pointer p-1"
//             >
//               <Camera className="size-5" strokeWidth={1.8} />
//             </button>
//           </div>

//           <button
//             type="submit"
//             aria-label={t("sendMessageAriaLabel")}
//             className="ds-border-secondary ds-text-secondary-brand hover:ds-bg-secondary hover:text-secondary-foreground ds-transition-fast flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border"
//           >
//             <Send className="size-4 rtl:-rotate-90" strokeWidth={2} />
//           </button>
//         </form>
//       </section>
//     </div>
//   );
// }
//---------------
"use client";

import React, { useState, useCallback, useRef, useEffect } from "react";
import { useTranslations } from "next-intl";
import {
  Search,
  Send,
  Camera,
  Smile,
  PlusCircle,
  Play,
  Pause,
  CheckCheck,
} from "@/assets/icons/icons";
import { cn } from "@/lib/utils";
import { ProfileAvatar } from "@/shared/components/atoms/ProfileAvatar";
import { Text } from "@/shared/components/atoms/Text";
import { Title } from "@/shared/components/atoms/Title";
import { Button } from "@/shared/components/ui/button";
import { CURRENT_USER_PROFILE } from "@/shared/utils/data";
import { AUDIO_WAVEFORM_HEIGHT_CLASSES } from "../../utils/data";
import { useMessages } from "../../hooks/useMessages";

export function MessagesView() {
  const t = useTranslations("messages");

  const {
    conversations: filteredConversations,
    activeConversation,
    searchQuery,
    setSearchQuery,
    selectConversation,
    sendMessage,
  } = useMessages();

  const [draftMessage, setDraftMessage] = useState<string>("");
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const handleSendMessage = useCallback(
    (e: React.SyntheticEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (!draftMessage.trim()) return;
      sendMessage(draftMessage);
      setDraftMessage("");
    },
    [draftMessage, sendMessage]
  );

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConversation?.messages.length]);

  const toggleAudioPlayback = useCallback((id: string) => {
    setPlayingAudioId(prev => (prev === id ? null : id));
  }, []);

  return (
    <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
      {/* Right Column in RTL: Conversations List */}
      <aside
        aria-label={t("conversationsListAriaLabel")}
        className="ds-bg ds-border-muted flex min-h-144 flex-col rounded-2xl border p-5 sm:p-6 lg:col-span-5"
      >
        <div className="mb-6 flex justify-end">
          <div className="relative w-full sm:w-68">
            <label htmlFor="chat-search-input" className="sr-only">
              {t("searchLabel")}
            </label>
            <Search
              className="ds-text-secondary pointer-events-none absolute inset-e-3.5 top-1/2 size-4 -translate-y-1/2"
              strokeWidth={2}
              aria-hidden="true"
            />
            <input
              id="chat-search-input"
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={t("searchPlaceholder")}
              className="ds-bg-primary-300 focus:ds-bg-card ds-text-primary placeholder:ds-text-secondary ds-border-muted focus:ds-border-focus focus:ring-ring/25 ds-transition-fast h-10 w-full rounded-xl border ps-4 pe-10 text-sm font-medium focus:ring-2 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-col gap-3.5 overflow-y-auto">
          {filteredConversations.map(conv => {
            const isSelected = conv.id === activeConversation?.id;

            return (
              <Button
                key={conv.id}
                type="button"
                variant="ghost"
                onClick={() => selectConversation(conv.id)}
                className={cn(
                  "ds-transition-fast relative flex h-auto w-full items-center justify-between gap-3 overflow-hidden rounded-xl border px-4 py-3.5 text-start font-normal whitespace-normal",
                  isSelected
                    ? "ds-bg-primary-200 hover:ds-bg-primary-200 ds-border-muted ds-shadow-sm"
                    : "ds-bg hover:bg-accent ds-border-muted"
                )}
              >
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="ds-bg-secondary absolute inset-y-0 inset-s-0 w-1 rounded-s-full"
                  />
                )}

                <div className="flex min-w-0 items-center gap-3">
                  <ProfileAvatar
                    src={conv.avatarUrl}
                    initials={conv.initials}
                    alt={conv.name}
                    size="md"
                    isOnline={conv.isOnline}
                  />
                  <div className="min-w-0">
                    <Text className="ds-text-primary truncate text-sm font-extrabold">
                      {conv.name}
                    </Text>
                    <Text className="ds-text-secondary mt-1 truncate text-xs font-medium">
                      {conv.lastMessage}
                    </Text>
                  </div>
                </div>

                <div className="flex shrink-0 flex-col items-end justify-between gap-1.5">
                  <Text as="span" className="ds-text-secondary-brand text-xs font-bold">
                    {conv.timeLabel}
                  </Text>
                  {conv.unreadCount > 0 ? (
                    <Text
                      as="span"
                      className="ds-bg-primary text-secondary-foreground flex size-5 items-center justify-center rounded-full text-xs font-extrabold"
                    >
                      {conv.unreadCount}
                    </Text>
                  ) : (
                    <span className="h-5" aria-hidden="true" />
                  )}
                </div>
              </Button>
            );
          })}

          {filteredConversations.length === 0 && (
            <Text className="ds-text-secondary py-10 text-center text-sm">{t("noResults")}</Text>
          )}
        </div>
      </aside>

      {/* Left Column in RTL: Active Chat Window */}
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
          {activeConversation?.messages.map(msg => {
            const isContact = msg.sender === "contact";

            return (
              <div
                key={msg.id}
                className={cn("flex flex-col", isContact ? "items-start" : "items-end")}
              >
                <div
                  className={cn(
                    "flex max-w-4/5 items-center gap-2.5 sm:max-w-3/4",
                    isContact ? "flex-row" : "flex-row-reverse"
                  )}
                >
                  <ProfileAvatar
                    src={isContact ? activeConversation.avatarUrl : CURRENT_USER_PROFILE.avatarUrl}
                    initials={
                      isContact ? activeConversation.initials : CURRENT_USER_PROFILE.initial
                    }
                    alt={isContact ? activeConversation.name : CURRENT_USER_PROFILE.name}
                    size="sm"
                  />

                  {msg.isAudio ? (
                    <div className="ds-bg-secondary text-secondary-foreground rounded-ts-sm ds-shadow-sm flex items-center gap-3.5 rounded-2xl px-4 py-3">
                      <div className="flex h-7 items-center gap-0.5" aria-hidden="true">
                        {AUDIO_WAVEFORM_HEIGHT_CLASSES.map((heightClass, idx) => (
                          <span
                            key={idx}
                            className={cn(
                              "ds-transition-fast w-0.5 rounded-full",
                              heightClass,
                              playingAudioId === msg.id && idx < 12 ? "ds-bg-primary" : "ds-bg-card"
                            )}
                          />
                        ))}
                      </div>

                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => toggleAudioPlayback(msg.id)}
                        aria-label={
                          playingAudioId === msg.id
                            ? t("pauseAudioAriaLabel")
                            : t("playAudioAriaLabel")
                        }
                        className="ds-bg-card ds-text-secondary-brand hover:bg-accent ds-transition-fast size-8 shrink-0 rounded-full"
                      >
                        {playingAudioId === msg.id ? (
                          <Pause className="size-3.5 fill-current" />
                        ) : (
                          <Play className="ms-0.5 size-3.5 fill-current" />
                        )}
                      </Button>
                    </div>
                  ) : (
                    <Text
                      as="div"
                      className={cn(
                        "px-4 py-2.5 text-xs leading-relaxed font-medium sm:text-sm",
                        isContact
                          ? "ds-bg-secondary text-secondary-foreground rounded-ts-sm ds-shadow-sm rounded-2xl"
                          : "ds-bg-primary-200 ds-text-secondary-brand ds-border-muted rounded-te-sm rounded-2xl border"
                      )}
                    >
                      {msg.text}
                    </Text>
                  )}
                </div>

                {msg.timestamp && (
                  <div
                    className={cn(
                      "ds-text-secondary mt-1.5 flex items-center gap-1.5 text-xs font-semibold",
                      isContact ? "ps-12" : "pe-12"
                    )}
                  >
                    <CheckCheck
                      className="ds-text-secondary-brand size-3.5"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                    <Text as="span" dir="ltr" className="ds-text-secondary text-xs font-semibold">
                      {msg.timestamp}
                    </Text>
                  </div>
                )}
              </div>
            );
          })}
          <div ref={chatEndRef} />
        </div>

        <form
          onSubmit={handleSendMessage}
          className="ds-bg-primary-200 ds-border-muted flex items-center gap-2.5 rounded-2xl border px-3.5 py-2"
        >
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={t("addAttachmentAriaLabel")}
            className="ds-text-secondary-brand hover:ds-text-primary-brand ds-transition-fast size-8 hover:bg-transparent"
          >
            <PlusCircle className="size-5" strokeWidth={1.9} />
          </Button>

          <label htmlFor="chat-message-input" className="sr-only">
            {t("messageInputLabel")}
          </label>
          <input
            id="chat-message-input"
            type="text"
            value={draftMessage}
            onChange={e => setDraftMessage(e.target.value)}
            placeholder={t("messageInputPlaceholder")}
            className="ds-text-primary placeholder:ds-text-disabled flex-1 bg-transparent px-1 text-xs font-medium focus:outline-none sm:text-sm"
          />

          <div className="ds-text-secondary-brand flex items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={t("insertEmojiAriaLabel")}
              className="ds-text-secondary-brand hover:ds-text-primary-brand ds-transition-fast size-8 hover:bg-transparent"
            >
              <Smile className="size-5" strokeWidth={1.8} />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={t("attachImageAriaLabel")}
              className="ds-text-secondary-brand hover:ds-text-primary-brand ds-transition-fast size-8 hover:bg-transparent"
            >
              <Camera className="size-5" strokeWidth={1.8} />
            </Button>
          </div>

          <Button
            type="submit"
            variant="ghost"
            size="icon-lg"
            aria-label={t("sendMessageAriaLabel")}
            className="ds-border-secondary ds-text-secondary-brand hover:ds-bg-secondary hover:text-secondary-foreground ds-transition-fast shrink-0 rounded-full border"
          >
            <Send className="size-4 rtl:-rotate-90" strokeWidth={2} />
          </Button>
        </form>
      </section>
    </div>
  );
}
