"use client";

import { BadgeCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { useGetProfile } from "@/shared/hooks/useGetProfile";
import { mapProfileDtoToSummary } from "@/shared/utils/profile";
import { ErrorState } from "@/core/ui-states";

export function ProfileHeader() {
  const t = useTranslations("profile");
  const { data, isLoading, isError, refetch } = useGetProfile();
  const profile = mapProfileDtoToSummary(data);

  if (isError) return <ErrorState onRetry={refetch} />;
  return (
    <header className="mb-6 flex items-center justify-start gap-3.5">
      <div
        className="ds-bg-primary-600 text-secondary-foreground ds-shadow-sm flex size-11 shrink-0 items-center justify-center rounded-full text-base font-bold"
        aria-hidden="true"
      >
        {isLoading ? null : profile.initial}
      </div>

      <div className="flex flex-col">
        {isLoading ? (
          <div className="ds-bg-surface-light h-5 w-36 animate-pulse rounded" />
        ) : (
          <h1 className="font-heading ds-text-primary text-base leading-snug font-extrabold sm:text-lg">
            {profile.name}
          </h1>
        )}
        <div className="ds-text-primary-brand mt-2 flex items-center gap-1.5 text-xs font-bold">
          {isLoading ? (
            <div className="ds-bg-surface-light h-5 w-36 animate-pulse rounded" />
          ) : (
            <>
              <BadgeCheck className="size-4" strokeWidth={2.2} aria-hidden="true" />
              <span>{t("verifiedAccount")}</span>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
