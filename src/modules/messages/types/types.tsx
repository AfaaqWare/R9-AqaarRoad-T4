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
  conversations: Conversation[];
  activeConversation: Conversation | null;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectConversation: (id: string) => void;
  sendMessage: (text: string) => void;
}
