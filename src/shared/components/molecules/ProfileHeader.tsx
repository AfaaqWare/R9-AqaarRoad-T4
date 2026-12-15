import { BadgeCheck } from "lucide-react";
import type { UserProfileSummary } from "../../types/types";
import { useTranslations } from "next-intl";

interface ProfileHeaderProps {
  profile: UserProfileSummary;
}

export function ProfileHeader({ profile }: ProfileHeaderProps) {
  const t = useTranslations("profile");
  return (
    <header className="mb-6 flex items-center justify-start gap-3.5">
      <div
        className="ds-bg-primary-600 text-secondary-foreground ds-shadow-sm flex size-11 shrink-0 items-center justify-center rounded-full text-base font-bold"
        aria-hidden="true"
      >
        {profile.initial}
      </div>

      <div className="flex flex-col">
        <h1 className="font-heading ds-text-primary text-base leading-snug font-extrabold sm:text-lg">
          {profile.name}
        </h1>
        <div className="ds-text-primary-brand mt-2 flex items-center gap-1.5 text-xs font-bold">
          <BadgeCheck className="size-4" strokeWidth={2.2} aria-hidden="true" />
          <span>{t("verifiedAccount")}</span>
        </div>
      </div>
    </header>
  );
}
