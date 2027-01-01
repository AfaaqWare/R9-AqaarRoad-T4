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
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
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
export interface GetConversationsParams {
  page?: number;
  pageSize?: number;
}

export interface ConversationPropertyDto {
  id: string;
  sellerId: string;
  title: string;
  purpose: string;
  status: string;
  propertyType: string;
  price: number;
  currency: string;
  areaSize: number;
  areaUnit: string;
  rentPeriod: string | null;
  bedroomsCount: number | null;
  bathroomsCount: number | null;
  primaryImage: string | null;
  city: string;
  state: string;
  publishedAtUtc: string;
  isFavorited: boolean | null;
}

export interface ConversationParticipantDto {
  id: string;
  firstName: string;
  lastName: string;
  profileImageStorageKey: string | null;
}

// Tighten once you inspect a conversation that has at least one message.
export interface LatestMessageDto {
  id?: string;
  text?: string | null;
  content?: string | null;
  createdAtUtc?: string | null;
}

export interface ConversationDto {
  id: string;
  property: ConversationPropertyDto;
  otherParticipant: ConversationParticipantDto;
  latestMessage: LatestMessageDto | string | null;
  lastActivityAtUtc: string;
  unreadMessageCount: number;
}

export interface ConversationsResponse {
  items: ConversationDto[];
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}
