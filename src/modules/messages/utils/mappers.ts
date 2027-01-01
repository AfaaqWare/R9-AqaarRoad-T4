import { resolveAvatarUrl } from "@/shared/utils/profile";
import type {
  Conversation,
  ConversationDto,
  ConversationParticipantDto,
  LatestMessageDto,
} from "../types/types";
import { UserProfileDto, UserProfileSummary } from "@/shared/types/types";

function getParticipantName({ firstName, lastName }: ConversationParticipantDto): string {
  return [firstName, lastName].filter(Boolean).join(" ").trim();
}

function getParticipantInitials({ firstName, lastName }: ConversationParticipantDto): string {
  return [firstName, lastName]
    .map(part => part.trim()[0])
    .filter(Boolean)
    .join("")
    .toUpperCase();
}

// function resolveAvatarUrl(storageKey: string | null): string | undefined {
//   if (!storageKey) return undefined;
//   return storageKey.startsWith("http://") || storageKey.startsWith("https://")
//     ? storageKey
//     : undefined;
// }

function extractLatestMessageText(
  latestMessage: LatestMessageDto | string | null,
  fallback: string
): string {
  if (!latestMessage) return fallback;
  if (typeof latestMessage === "string") return latestMessage.trim() || fallback;
  return latestMessage.text?.trim() || latestMessage.content?.trim() || fallback;
}

function formatConversationTime(isoDate: string, locale: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";

  const now = new Date();
  const isSameDay =
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate();

  return new Intl.DateTimeFormat(
    locale === "ar" ? "ar-EG" : "en-US",
    isSameDay ? { hour: "2-digit", minute: "2-digit" } : { month: "short", day: "numeric" }
  ).format(date);
}

export function mapConversationDtoToUi(
  dto: ConversationDto,
  locale: string,
  emptyMessageLabel: string
): Conversation {
  return {
    id: dto.id,
    name: getParticipantName(dto.otherParticipant),
    lastMessage: extractLatestMessageText(dto.latestMessage, emptyMessageLabel),
    timeLabel: formatConversationTime(dto.lastActivityAtUtc, locale),
    unreadCount: dto.unreadMessageCount,
    avatarUrl: resolveAvatarUrl(dto.otherParticipant.profileImageStorageKey),
    initials: getParticipantInitials(dto.otherParticipant),
    messages: [],
  };
}

export function mapProfileDtoToSummary(
  profile: UserProfileDto | undefined,
  fallback: UserProfileSummary
): UserProfileSummary {
  if (!profile) return fallback;

  const fullName = [profile.firstName, profile.lastName].filter(Boolean).join(" ").trim();
  const name = fullName || profile.userName || fallback.name;
  const initial = (name[0] ?? fallback.initial).toUpperCase();
  const avatarUrl = resolveAvatarUrl(
    profile.profileImageUrl ?? profile.profileImageStorageKey ?? null
  );

  return {
    name,
    initial,
    verifiedLabel: fallback.verifiedLabel,
    avatarUrl: avatarUrl || "",
  };
}
