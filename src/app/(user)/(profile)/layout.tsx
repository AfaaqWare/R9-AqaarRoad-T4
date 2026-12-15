import type { ReactNode } from "react";
import { ProfileHeader } from "@/shared/components/molecules/ProfileHeader";
import { ProfileNavTabs } from "@/shared/components/molecules/ProfileNavTabs";
import {
  CURRENT_USER_PROFILE,
  INITIAL_UNREAD_COUNTS,
} from "@/shared/utils/data";

export default function ProfileCommunicationsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex-1 ds-bg-primary-300 ds-text-primary py-6 sm:py-8 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <ProfileHeader profile={CURRENT_USER_PROFILE} />
        <ProfileNavTabs
          unreadMessagesCount={INITIAL_UNREAD_COUNTS.messages}
          unreadNotificationsCount={INITIAL_UNREAD_COUNTS.notifications}
        />
        <main>{children}</main>
      </div>
    </div>
  );
}
