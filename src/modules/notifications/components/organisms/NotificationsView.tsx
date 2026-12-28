"use client";

import { useLocale, useTranslations } from "next-intl";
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
import { useNotifications } from "../../hooks/useNotifications";

function renderCategoryIcon(type: string) {
  const className = "size-4";

  switch (type) {
    case "NewInquiry":
      return <HomeIcon className={cn(className, "ds-text-primary-brand")} strokeWidth={2} />;
    case "PriceDrop":
      return (
        <CircleDollarSignIcon className={cn(className, "ds-text-primary-brand")} strokeWidth={2} />
      );
    case "ViewingConfirmed":
      return (
        <CalendarCheck2Icon className={cn(className, "ds-text-primary-brand")} strokeWidth={2} />
      );
    default:
      return <SettingsIcon className={cn(className, "ds-text-secondary-brand")} strokeWidth={2} />;
  }
}

export function NotificationsView() {
  const locale = useLocale();
  const t = useTranslations("notifications");
  const { notifications, error, isError, isLoading, refetch, isRead, markAsRead, isMarkingAsRead } =
    useNotifications();

  if (isLoading) {
    return (
      <section aria-label={t("listLabel")} aria-live="polite" className="flex flex-col gap-4">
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
          className="ds-text-primary-brand h-auto self-start p-0 text-sm font-semibold"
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
      {notifications.map(item => {
        const itemIsUnread = !isRead(item);
        const createdAt = new Date(item.createdAtUtc);
        const timeLabel = Number.isNaN(createdAt.getTime())
          ? item.createdAtUtc
          : new Intl.DateTimeFormat(locale, {
              dateStyle: "medium",
              timeStyle: "short",
            }).format(createdAt);

        return (
          <Button
            key={item.id}
            type="button"
            variant="ghost"
            disabled={!itemIsUnread || isMarkingAsRead}
            onClick={() => markAsRead(item)}
            className={cn(
              "ds-border-muted ds-transition-fast flex h-auto w-full items-center justify-between gap-4 rounded-xl border px-5 py-4 text-start whitespace-normal sm:px-6",
              itemIsUnread ? "ds-bg-primary-200 hover:bg-accent" : "ds-bg hover:bg-accent"
            )}
          >
            <span className="flex min-w-0 items-start gap-3.5">
              <span
                className="ds-border ds-bg-stats-gray-soft mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border"
                aria-hidden="true"
              >
                {renderCategoryIcon(item.type)}
              </span>

              <span className="min-w-0">
                <Title
                  as="h2"
                  size="xs"
                  className="ds-text-secondary-brand text-sm leading-snug font-extrabold sm:text-base"
                >
                  {item.title}
                </Title>
                <Text
                  size="sm"
                  className="ds-text-secondary mt-1 text-xs leading-relaxed font-medium sm:text-sm"
                >
                  {item.message}
                </Text>
              </span>
            </span>

            <span className="mt-1 flex shrink-0 items-center gap-2 self-start">
              {itemIsUnread && (
                <span
                  role="img"
                  aria-label={t("unread")}
                  className="ds-bg-secondary size-2 rounded-full"
                />
              )}
              <time
                dateTime={item.createdAtUtc}
                className="ds-text-secondary text-xs font-semibold whitespace-nowrap"
              >
                {timeLabel}
              </time>
            </span>
          </Button>
        );
      })}
    </section>
  );
}
