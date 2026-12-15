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
