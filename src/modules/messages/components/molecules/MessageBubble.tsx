"use client";

import { useTranslations } from "next-intl";
import { Play, Pause, CheckCheck } from "@/assets/icons/icons";
import { cn } from "@/lib/utils";
import { ProfileAvatar } from "@/shared/components/atoms/ProfileAvatar";
import { Text } from "@/shared/components/atoms/Text";
import { Button } from "@/shared/components/ui/button";

import type { MessageBubbleProps } from "../../types/types";
import { AUDIO_WAVEFORM_HEIGHT_CLASSES } from "../../utils/data";

export function MessageBubble({
  message,
  contact,
  currentUser,
  isPlayingAudio,
  onToggleAudio,
}: MessageBubbleProps) {
  const t = useTranslations("messages");
  const isContact = message.sender === "contact";

  return (
    <div className={cn("flex flex-col", isContact ? "items-start" : "items-end")}>
      <div
        className={cn(
          "flex max-w-4/5 items-center gap-2.5 sm:max-w-3/4",
          isContact ? "flex-row" : "flex-row-reverse"
        )}
      >
        <ProfileAvatar
          src={isContact ? contact.avatarUrl : currentUser.avatarUrl}
          initials={isContact ? contact.initials : currentUser.initial}
          alt={isContact ? contact.name : currentUser.name}
          size="sm"
        />

        {message.isAudio ? (
          <div className="ds-bg-secondary text-secondary-foreground rounded-ts-sm ds-shadow-sm flex items-center gap-3.5 rounded-2xl px-4 py-3">
            <div className="flex h-7 items-center gap-0.5" aria-hidden="true">
              {AUDIO_WAVEFORM_HEIGHT_CLASSES.map((heightClass, idx) => (
                <span
                  key={idx}
                  className={cn(
                    "ds-transition-fast w-0.5 rounded-full",
                    heightClass,
                    isPlayingAudio && idx < 12 ? "ds-bg-primary" : "ds-bg-card"
                  )}
                />
              ))}
            </div>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => onToggleAudio(message.id)}
              aria-label={isPlayingAudio ? t("pauseAudioAriaLabel") : t("playAudioAriaLabel")}
              className="ds-bg-card ds-text-secondary-brand hover:bg-accent ds-transition-fast size-8 shrink-0 rounded-full"
            >
              {isPlayingAudio ? (
                <Pause className="size-3.5 fill-current" />
              ) : (
                <Play className="ms-0.5 size-3.5 fill-current" />
              )}
            </Button>
          </div>
        ) : (
          <Text
            as="div"
            className={cn(
              "px-4 py-2.5 text-xs leading-relaxed font-medium sm:text-sm",
              isContact
                ? "ds-bg-secondary text-secondary-foreground rounded-ts-sm ds-shadow-sm rounded-2xl"
                : "ds-bg-primary-200 ds-text-secondary-brand ds-border-muted rounded-te-sm rounded-2xl border"
            )}
          >
            {message.text}
          </Text>
        )}
      </div>

      {message.timestamp && (
        <div
          className={cn(
            "ds-text-secondary mt-1.5 flex items-center gap-1.5 text-xs font-semibold",
            isContact ? "ps-12" : "pe-12"
          )}
        >
          <CheckCheck
            className="ds-text-secondary-brand size-3.5"
            strokeWidth={2.2}
            aria-hidden="true"
          />
          <Text as="span" dir="ltr" className="ds-text-secondary text-xs font-semibold">
            {message.timestamp}
          </Text>
        </div>
      )}
    </div>
  );
}
