"use client";

import { useState, useCallback } from "react";
import { Home, CircleDollarSign, CalendarCheck2, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { INITIAL_NOTIFICATIONS } from "../../utils/data";
import { NotificationCategory, NotificationItem } from "../../types/types";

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
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS,
  );

  const handleToggleRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isUnread: !item.isUnread } : item,
      ),
    );
  }, []);

  return (
    <section aria-label="قائمة الإشعارات" className="flex flex-col gap-4">
      {notifications.map((item) => (
        <article
          key={item.id}
          onClick={() => handleToggleRead(item.id)}
          className={cn(
            "w-full rounded-xl border ds-border-muted px-5 sm:px-6 py-4 flex items-center justify-between gap-4 ds-transition-fast cursor-pointer",
            item.isUnread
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
            {item.isUnread && (
              <span
                aria-label="غير مقروء"
                className="size-2 rounded-full ds-bg-secondary"
              />
            )}
            <time className="ds-text-secondary text-xs font-semibold whitespace-nowrap">
              {item.timeLabel}
            </time>
          </div>
        </article>
      ))}
    </section>
  );
}
