"use client";

import { useTranslations } from "next-intl";
import InputForm from "@/shared/components/atoms/inputForm";
import { Text } from "@/shared/components/atoms/Text";
import { useVideoUrl } from "../../hooks/useVideoUrl";
import { VIDEO_URL_INPUT_ID } from "../../utils/constants";

const ERROR_ID = `${VIDEO_URL_INPUT_ID}-error`;

export function VideoLinkField() {
  const t = useTranslations("addProperty.stepThree.video");
  const { videoUrl, setVideoUrl, error, validate } = useVideoUrl();

  return (
    <div className="flex flex-col gap-(--space-md)">
      <label htmlFor={VIDEO_URL_INPUT_ID}>
        <Text as="span" size="sm" tone="title" weight="bold">
          {t("label")}
        </Text>
      </label>
      <InputForm
        id={VIDEO_URL_INPUT_ID}
        variant="property"
        type="url"
        inputMode="url"
        dir="ltr"
        placeholder={t("placeholder")}
        value={videoUrl}
        onChange={(event) => setVideoUrl(event.target.value)}
        onBlur={validate}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? ERROR_ID : undefined}
        onFocus={validate}
      />
      {error && (
        <Text id={ERROR_ID} role="alert" size="xs" tone="error">
          {t(`errors.${error}`)}
        </Text>
      )}
    </div>
  );
}