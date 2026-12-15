import { BadgeCheck } from "lucide-react";
import type { UserProfileSummary } from "../../types/types";

interface ProfileHeaderProps {
  profile: UserProfileSummary;
}

export function ProfileHeader({ profile }: ProfileHeaderProps) {
  return (
    <header className="flex items-center justify-start gap-3.5 mb-6">
      <div
        className="size-11 rounded-full ds-bg-primary-600 text-secondary-foreground font-bold text-base flex items-center justify-center ds-shadow-sm shrink-0"
        aria-hidden="true"
      >
        {profile.initial}
      </div>

      <div className="flex flex-col">
        <h1 className="font-heading ds-text-primary text-base sm:text-lg font-extrabold leading-snug">
          {profile.name}
        </h1>
        <div className="flex items-center gap-1.5 ds-text-primary-brand text-xs font-bold mt-0.5">
          <BadgeCheck className="size-4" strokeWidth={2.2} aria-hidden="true" />
          <span>{profile.verifiedLabel}</span>
        </div>
      </div>
    </header>
  );
}
