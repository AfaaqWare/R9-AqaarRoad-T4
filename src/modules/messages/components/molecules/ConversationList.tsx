"use client";

import { useTranslations } from "next-intl";
import { Search } from "@/assets/icons/icons";
import { cn } from "@/lib/utils";
import { ProfileAvatar } from "@/shared/components/atoms/ProfileAvatar";
import { Text } from "@/shared/components/atoms/Text";
import { Button } from "@/shared/components/ui/button";
import type { ConversationListProps } from "../../types/types";

export function ConversationList({
  conversations,
  activeConversationId,
  searchQuery,
  onSearchChange,
  onSelectConversation,
}: ConversationListProps) {
  const t = useTranslations("messages");

  return (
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
            onChange={e => onSearchChange(e.target.value)}
            placeholder={t("searchPlaceholder")}
            className="ds-bg-primary-300 focus:ds-bg-card ds-text-primary placeholder:ds-text-secondary ds-border-muted focus:ds-border-focus focus:ring-ring/25 ds-transition-fast h-10 w-full rounded-xl border ps-4 pe-10 text-sm font-medium focus:ring-2 focus:outline-none"
          />
        </div>
      </div>

      <div className="-m-1 flex flex-col gap-3.5 overflow-y-auto p-1">
        {conversations.map(conv => {
          const isSelected = conv.id === activeConversationId;

          return (
            <Button
              key={conv.id}
              type="button"
              variant="ghost"
              onClick={() => onSelectConversation(conv.id)}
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

        {conversations.length === 0 && (
          <Text className="ds-text-secondary py-10 text-center text-sm">{t("noResults")}</Text>
        )}
      </div>
    </aside>
  );
}
