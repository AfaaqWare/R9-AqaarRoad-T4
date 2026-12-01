"use client";

import { useState, useCallback } from "react";
import { Home, CircleDollarSign, CalendarCheck2, Settings } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import apiClient from "@/services/ApiClient";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getApiErrorMessage } from "@/shared/utils/getApiErrorMessage";
import type { NotificationCategory, NotificationItem } from "../../types/types";



function renderCategoryIcon(category: NotificationCategory) {
  switch (category) {
    case "property_match":
    case "new_area_listings":
      return <Home className="size-4 ds-text-primary-brand" strokeWidth={2} />;
    case "price_drop":
      return (
        <CircleDollarSign
          className="size-4 ds-text-primary-brand"
          strokeWidth={2}
        />
      );
    case "viewing_confirmed":
      return (
        <CalendarCheck2
          className="size-4 ds-text-primary-brand"
          strokeWidth={2}
        />
      );
    case "under_review":
    case "account_verified":
    default:
      return (
        <Settings className="size-4 ds-text-secondary-brand" strokeWidth={2} />
      );
  }
}

export function NotificationsView() {
  const t = useTranslations("notifications");
  const [unreadOverrides, setUnreadOverrides] = useState<Record<string, boolean>>(
    {},
  );
  const {
    data: notifications,
    error,
    isError,
    isLoading,
    refetch,
  } = useApiQuery<NotificationItem[]>({
    queryKey: ["notifications", 1, 20],
    queryFn: () =>
      apiClient.get<NotificationItem[]>("/api/Notifications", {
        page: 1,
        pageSize: 20,
      }),
  });

  const handleToggleRead = useCallback((item: NotificationItem) => {
    setUnreadOverrides((prev) => ({
      ...prev,
      [item.id]: !(prev[item.id] ?? item.isUnread),
    }));
  }, []);

  if (isLoading) {
    return (
      <section
        aria-label={t("listLabel")}
        aria-live="polite"
        className="flex flex-col gap-4"
      >
        <p className="ds-text-secondary text-sm">{t("loading")}</p>
      </section>
    );
  }

  if (isError) {
    return (
      <section
        aria-label={t("listLabel")}
        className="flex flex-col gap-4"
      >
        <p role="alert" className="ds-text-error-notification text-sm">
          {getApiErrorMessage(error, t("loadError"))}
        </p>
        <button
          type="button"
          onClick={() => refetch()}
          className="ds-text-primary-brand text-sm font-semibold"
        >
          {t("retry")}
        </button>
      </section>
    );
  }

  if (!notifications?.length) {
    return (
      <section aria-label={t("listLabel")} className="flex flex-col gap-4">
        <p className="ds-text-secondary text-sm">{t("empty")}</p>
      </section>
    );
  }

  return (
    <section aria-label={t("listLabel")} className="flex flex-col gap-4">
      {notifications.map((item) => {
        const isUnread = unreadOverrides[item.id] ?? item.isUnread;

        return (
          <article
            key={item.id}
            onClick={() => handleToggleRead(item)}
            className={cn(
              "w-full rounded-xl border ds-border-muted px-5 sm:px-6 py-4 flex items-center justify-between gap-4 ds-transition-fast cursor-pointer",
              isUnread
                ? "ds-bg-primary-200 hover:bg-accent"
                : "ds-bg hover:bg-accent",
            )}
          >
            {/* Right side in RTL: Category Icon + Title & Description */}
            <div className="flex items-start gap-3.5 min-w-0">
              <div
                className="size-8 rounded-lg ds-bg-stats-gray-soft border ds-border flex items-center justify-center shrink-0 mt-0.5"
                aria-hidden="true"
              >
                {renderCategoryIcon(item.category)}
              </div>

              <div className="min-w-0">
                <h2 className="ds-text-secondary-brand text-sm sm:text-base font-extrabold leading-snug">
                  {item.title}
                </h2>
                <p className="ds-text-secondary text-xs sm:text-sm font-medium mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>

            {/* Left side in RTL: Unread Dot + Timestamp */}
            <div className="flex items-center gap-2 shrink-0 self-start mt-1">
              {isUnread && (
                <span
                  aria-label={t("unread")}
                  className="size-2 rounded-full ds-bg-secondary"
                />
              )}
              <time className="ds-text-secondary text-xs font-semibold whitespace-nowrap">
                {item.timeLabel}
              </time>
            </div>
          </article>
        );
      })}
    </section>
  );
}
