"use client";

import React, { useState, useCallback } from "react";
import { useTranslations } from "next-intl";
import { Send, CameraIcon, Smile, PlusCircle } from "@/assets/icons/icons";
import { Button } from "@/shared/components/ui/button";
import type { MessageComposerProps } from "../../types/types";

export function MessageComposer({ onSendMessage, disabled = false }: MessageComposerProps) {
  const t = useTranslations("messages");
  const [draftMessage, setDraftMessage] = useState("");

  const handleSubmit = useCallback(
    (e: React.SyntheticEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (!draftMessage.trim() || disabled) return;
      onSendMessage(draftMessage);
      setDraftMessage("");
    },
    [draftMessage, disabled, onSendMessage]
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="ds-bg-primary-200 ds-border-muted flex items-center gap-2.5 rounded-2xl border px-3.5 py-2"
    >
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={t("addAttachmentAriaLabel")}
        className="ds-text-secondary-brand hover:ds-text-primary-brand ds-transition-fast size-8 hover:bg-transparent"
      >
        <PlusCircle className="size-5" strokeWidth={1.9} />
      </Button>

      <label htmlFor="chat-message-input" className="sr-only">
        {t("messageInputLabel")}
      </label>
      <input
        id="chat-message-input"
        type="text"
        value={draftMessage}
        disabled={disabled}
        onChange={e => setDraftMessage(e.target.value)}
        placeholder={t("messageInputPlaceholder")}
        className="ds-text-primary placeholder:ds-text-disabled flex-1 bg-transparent px-1 text-xs font-medium focus:outline-none sm:text-sm"
      />

      <div className="ds-text-secondary-brand flex items-center gap-1">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={t("insertEmojiAriaLabel")}
          className="ds-text-secondary-brand hover:ds-text-primary-brand ds-transition-fast size-8 hover:bg-transparent"
        >
          <Smile className="size-5" strokeWidth={1.8} />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={t("attachImageAriaLabel")}
          className="ds-text-secondary-brand hover:ds-text-primary-brand ds-transition-fast size-8 hover:bg-transparent"
        >
          <CameraIcon className="size-5" strokeWidth={1.8} />
        </Button>
      </div>

      <Button
        type="submit"
        variant="ghost"
        size="icon-lg"
        disabled={disabled}
        aria-label={t("sendMessageAriaLabel")}
        className="ds-border-secondary ds-text-secondary-brand hover:ds-bg-secondary hover:text-secondary-foreground ds-transition-fast shrink-0 rounded-full border"
      >
        <Send className="size-4 rtl:-rotate-90" strokeWidth={2} />
      </Button>
    </form>
  );
}
