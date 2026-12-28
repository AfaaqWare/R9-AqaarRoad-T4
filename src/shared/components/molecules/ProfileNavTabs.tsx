"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { useUnreadNotificationsCount } from "@/modules/notifications/hooks/useUnreadNotificationsCount";

interface ProfileNavTabsProps {
  unreadMessagesCount: number;
}

export function ProfileNavTabs({ unreadMessagesCount }: ProfileNavTabsProps) {
  const pathname = usePathname();
  const t = useTranslations("profile");
  const { unreadCount: unreadNotificationsCount } = useUnreadNotificationsCount();
  const isNotificationsActive = pathname.includes("/notifications");
  const isMessagesActive = !isNotificationsActive;

  return (
    <nav aria-label="تنقل الرسائل والإشعارات" className="mb-8 flex justify-center sm:mb-10">
      <div className="ds-bg-primary-300 ds-border-muted ds-shadow-sm inline-flex items-center gap-2 rounded-2xl border p-1.5">
        <Link
          href="/messages"
          aria-current={isMessagesActive ? "page" : undefined}
          className={cn(
            "ds-transition-fast flex h-12 min-w-40 items-center justify-center gap-3 rounded-xl px-5 text-sm font-bold sm:min-w-48 sm:text-base",
            isMessagesActive
              ? "ds-bg-secondary text-secondary-foreground ds-shadow-sm"
              : "ds-text-primary-brand hover:bg-accent"
          )}
        >
          <span>{t("tabs.messages")}</span>
          <span
            className={cn(
              "inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-xs font-extrabold",
              isMessagesActive
                ? "bg-foreground text-secondary-foreground"
                : "ds-bg-primary text-secondary-foreground"
            )}
          >
            {unreadMessagesCount}
          </span>
        </Link>

        <Link
          href="/notifications"
          aria-current={isNotificationsActive ? "page" : undefined}
          className={cn(
            "ds-transition-fast flex h-12 min-w-40 items-center justify-center gap-3 rounded-xl px-5 text-sm font-bold sm:min-w-48 sm:text-base",
            isNotificationsActive
              ? "ds-bg-secondary text-secondary-foreground ds-shadow-sm"
              : "ds-text-primary-brand hover:bg-accent"
          )}
        >
          <span>{t("tabs.notifications")}</span>
          <span
            className={cn(
              "inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-xs font-extrabold",
              isNotificationsActive
                ? "bg-foreground text-secondary-foreground"
                : "ds-bg-primary text-secondary-foreground"
            )}
          >
            {unreadNotificationsCount}
          </span>
        </Link>
      </div>
    </nav>
  );
}
