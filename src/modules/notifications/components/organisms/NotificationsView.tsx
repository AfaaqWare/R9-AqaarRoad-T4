"use client";

import { useTranslations } from "next-intl";
import {
  CalendarCheck2Icon,
  CircleDollarSignIcon,
  HomeIcon,
  SettingsIcon,
} from "@/assets/icons/icons";
import { cn } from "@/lib/utils";
import { Button } from "@/shared/components/ui/button";
import { Text } from "@/shared/components/atoms/Text";
import { Title } from "@/shared/components/atoms/Title";
import { getApiErrorMessage } from "@/shared/utils/getApiErrorMessage";
import type { NotificationCategory } from "../../types/types";
import { useNotifications } from "../../hooks/useNotifications";

function renderCategoryIcon(category: NotificationCategory) {
  const className = "size-4";

  switch (category) {
    case "property_match":
    case "new_area_listings":
      return <HomeIcon className={cn(className, "ds-text-primary-brand")} strokeWidth={2} />;
    case "price_drop":
      return (
        <CircleDollarSignIcon
          className={cn(className, "ds-text-primary-brand")}
          strokeWidth={2}
        />
      );
    case "viewing_confirmed":
      return (
        <CalendarCheck2Icon
          className={cn(className, "ds-text-primary-brand")}
          strokeWidth={2}
        />
      );
    case "under_review":
    case "account_verified":
    default:
      return (
        <SettingsIcon
          className={cn(className, "ds-text-secondary-brand")}
          strokeWidth={2}
        />
      );
  }
}

export function NotificationsView() {
  const t = useTranslations("notifications");
  const {
    notifications,
    error,
    isError,
    isLoading,
    refetch,
    isUnread,
    toggleRead,
  } = useNotifications();

  if (isLoading) {
    return (
      <section
        aria-label={t("listLabel")}
        aria-live="polite"
        className="flex flex-col gap-4"
      >
        <Text size="sm" className="ds-text-secondary">
          {t("loading")}
        </Text>
      </section>
    );
  }

  if (isError) {
    return (
      <section aria-label={t("listLabel")} className="flex flex-col gap-4">
        <Text role="alert" size="sm" className="ds-text-error-notification">
          {getApiErrorMessage(error, t("loadError"))}
        </Text>
        <Button
          type="button"
          variant="ghost"
          onClick={() => void refetch()}
          className="h-auto self-start p-0 ds-text-primary-brand text-sm font-semibold"
        >
          {t("retry")}
        </Button>
      </section>
    );
  }

  if (!notifications?.length) {
    return (
      <section aria-label={t("listLabel")} className="flex flex-col gap-4">
        <Text size="sm" className="ds-text-secondary">
          {t("empty")}
        </Text>
      </section>
    );
  }

  return (
    <section aria-label={t("listLabel")} className="flex flex-col gap-4">
      {notifications.map((item) => {
        const itemIsUnread = isUnread(item);

        return (
          <Button
            key={item.id}
            type="button"
            variant="ghost"
            aria-pressed={itemIsUnread}
            onClick={() => toggleRead(item)}
            className={cn(
              "w-full h-auto rounded-xl border ds-border-muted px-5 py-4 sm:px-6 flex items-center justify-between gap-4 ds-transition-fast text-start whitespace-normal",
              itemIsUnread
                ? "ds-bg-primary-200 hover:bg-accent"
                : "ds-bg hover:bg-accent",
            )}
          >
            <span className="flex min-w-0 items-start gap-3.5">
              <span
                className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border ds-border ds-bg-stats-gray-soft"
                aria-hidden="true"
              >
                {renderCategoryIcon(item.category)}
              </span>

              <span className="min-w-0">
                <Title
                  as="h2"
                  size="xs"
                  className="ds-text-secondary-brand text-sm font-extrabold leading-snug sm:text-base"
                >
                  {item.title}
                </Title>
                <Text
                  size="sm"
                  className="ds-text-secondary mt-1 text-xs font-medium leading-relaxed sm:text-sm"
                >
                  {item.description}
                </Text>
              </span>
            </span>

            <span className="mt-1 flex shrink-0 items-center gap-2 self-start">
              {itemIsUnread && (
                <span
                  role="img"
                  aria-label={t("unread")}
                  className="size-2 rounded-full ds-bg-secondary"
                />
              )}
              <Text
                as="span"
                size="xs"
                className="ds-text-secondary whitespace-nowrap font-semibold"
              >
                {item.timeLabel}
              </Text>
            </span>
          </Button>
        );
      })}
    </section>
  );
}
