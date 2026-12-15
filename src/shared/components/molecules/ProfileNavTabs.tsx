"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

interface ProfileNavTabsProps {
  unreadMessagesCount: number;
  unreadNotificationsCount: number;
}

export function ProfileNavTabs({
  unreadMessagesCount,
  unreadNotificationsCount,
}: ProfileNavTabsProps) {
  const pathname = usePathname();
  const isNotificationsActive = pathname.includes("/notifications");
  const isMessagesActive = !isNotificationsActive;

  return (
    <nav
      aria-label="تنقل الرسائل والإشعارات"
      className="flex justify-center mb-8 sm:mb-10"
    >
      <div className="inline-flex items-center ds-bg-primary-300 border ds-border-muted rounded-2xl p-1.5 gap-2 ds-shadow-sm">
        <Link
          href="/messages"
          aria-current={isMessagesActive ? "page" : undefined}
          className={cn(
            "flex items-center justify-center gap-3 min-w-40 sm:min-w-48 h-12 px-5 rounded-xl text-sm sm:text-base font-bold ds-transition-fast",
            isMessagesActive
              ? "ds-bg-secondary text-secondary-foreground ds-shadow-sm"
              : "ds-text-primary-brand hover:bg-accent",
          )}
        >
          <span>الرسائل</span>
          <span
            className={cn(
              "inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full text-xs font-extrabold",
              isMessagesActive
                ? "bg-foreground text-secondary-foreground"
                : "ds-bg-primary text-secondary-foreground",
            )}
          >
            {unreadMessagesCount}
          </span>
        </Link>

        <Link
          href="/notifications"
          aria-current={isNotificationsActive ? "page" : undefined}
          className={cn(
            "flex items-center justify-center gap-3 min-w-40 sm:min-w-48 h-12 px-5 rounded-xl text-sm sm:text-base font-bold ds-transition-fast",
            isNotificationsActive
              ? "ds-bg-secondary text-secondary-foreground ds-shadow-sm"
              : "ds-text-primary-brand hover:bg-accent",
          )}
        >
          <span>الإشعارات</span>
          <span
            className={cn(
              "inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full text-xs font-extrabold",
              isNotificationsActive
                ? "bg-foreground text-secondary-foreground"
                : "ds-bg-primary text-secondary-foreground",
            )}
          >
            {unreadNotificationsCount}
          </span>
        </Link>
      </div>
    </nav>
  );
}
