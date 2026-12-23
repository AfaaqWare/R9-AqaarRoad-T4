"use client";

import { useDropzone } from "react-dropzone";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { UploadIcon } from "@/assets/icons/icons";
import { Icon } from "@/shared/components/atoms/Icon";
import { Text } from "@/shared/components/atoms/Text";
import { buttonVariants } from "@/shared/components/ui/button";
import { useImageSelection } from "../../hooks/useImageSelection";
import type { PhotoDropzoneProps } from "@/modules/properties/types/addProperty.types";
import { ACCEPTED_IMAGE_TYPES, MAX_IMAGE_SIZE_BYTES, MAX_IMAGE_SIZE_MB } from "../../utils/constants";

const HINT_ID = "photo-dropzone-hint";

export function PhotoDropzone({ remainingSlots, onImagesReady }: PhotoDropzoneProps) {
  const t = useTranslations("addProperty.stepThree.dropzone");
  const { handleDrop, isProcessing } = useImageSelection({ remainingSlots, onImagesReady });
  const disabled = isProcessing || remainingSlots === 0;

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: ACCEPTED_IMAGE_TYPES,
    maxSize: MAX_IMAGE_SIZE_BYTES,
    onDrop: handleDrop,
    disabled,
  });

  return (
    <div
      {...getRootProps({ role: "button", "aria-describedby": HINT_ID, "aria-disabled": disabled, "aria-busy": isProcessing })}
      className={cn(
        "ds-bg-dropzone ds-border-dropzone ds-transition-fast flex min-h-71.75 cursor-pointer flex-col items-center justify-center gap-(--space-lg) rounded-lg border-2 border-dashed px-(--space-xl) py-10 text-center",
        isDragActive && "ds-bg-dropzone-active",
        disabled && "cursor-not-allowed opacity-60",
      )}
    >
      <input {...getInputProps()} />
      <Icon icon={UploadIcon} variant="soft" size="2xl" tone="primary" />

      <div className="flex flex-col gap-(--space-md)">
        <Text tone="title" weight="bold">
          {isProcessing ? t("processing") : t("title")}
        </Text>
        <Text id={HINT_ID} size="xs" weight="regular">
          {t("hint", { maxSize: MAX_IMAGE_SIZE_MB })}
        </Text>
      </div>
      <span className={buttonVariants({ variant: "navy", size: "cta" })}>{t("button")}</span>
    </div>
  );
}