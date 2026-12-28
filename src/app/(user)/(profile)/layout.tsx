import type { ReactNode } from "react";
import { ProfileHeader } from "@/shared/components/molecules/ProfileHeader";
import { ProfileNavTabs } from "@/shared/components/molecules/ProfileNavTabs";
import { CURRENT_USER_PROFILE, INITIAL_UNREAD_COUNTS } from "@/shared/utils/data";

export default function ProfileCommunicationsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="ds-bg-primary-300 ds-text-primary flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <ProfileHeader profile={CURRENT_USER_PROFILE} />
        <ProfileNavTabs unreadMessagesCount={INITIAL_UNREAD_COUNTS.messages} />
        <main>{children}</main>
      </div>
    </div>
  );
}
