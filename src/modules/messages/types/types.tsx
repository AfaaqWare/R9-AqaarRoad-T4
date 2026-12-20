import { UserProfileSummary } from "@/shared/types/types";

export interface ChatMessage {
  id: string;
  sender: "contact" | "me";
  text?: string;
  isAudio?: boolean;
  audioDuration?: string;
  timestamp?: string;
  isRead?: boolean;
}

export interface Conversation {
  id: string;
  name: string;
  lastMessage: string;
  timeLabel: string;
  unreadCount: number;
  isOnline?: boolean;
  avatarUrl?: string;
  initials?: string;
  messages: ChatMessage[];
}

export interface UseMessagesResult {
  currentUser: UserProfileSummary;
  conversations: Conversation[];
  activeConversation: Conversation | null;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectConversation: (id: string) => void;
  sendMessage: (text: string) => void;
}
export interface ConversationListProps {
  conversations: Conversation[];
  activeConversationId?: string;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSelectConversation: (id: string) => void;
}
export interface MessageBubbleProps {
  message: ChatMessage;
  contact: Pick<Conversation, "name" | "avatarUrl" | "initials">;
  currentUser: UserProfileSummary;
  isPlayingAudio: boolean;
  onToggleAudio: (id: string) => void;
}
export interface MessageComposerProps {
  onSendMessage: (text: string) => void;
  disabled?: boolean;
}
