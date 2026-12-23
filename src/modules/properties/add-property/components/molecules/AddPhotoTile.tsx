"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { PlusIcon } from "@/assets/icons/icons";
import { Icon } from "@/shared/components/atoms/Icon";
import { usePhotoDropzone } from "../../hooks/usePhotoDropzone";
import type { PhotoDropzoneProps } from "@/modules/properties/types/addProperty.types";

export function AddPhotoTile(props: PhotoDropzoneProps) {
  const t = useTranslations("addProperty.stepThree.uploaded");
  const { getRootProps, getInputProps, isDragActive, disabled, isProcessing } = usePhotoDropzone(props);

  return (
    <div
      {...getRootProps({ role: "button", "aria-label": t("addMore"), "aria-disabled": disabled, "aria-busy": isProcessing })}
      className={cn(
        "ds-bg-add-tile ds-border-add-tile ds-transition-fast flex aspect-video w-full cursor-pointer items-center justify-center rounded-(--radius-control) border-2 border-dashed",
        isDragActive && "ds-bg-dropzone-active",
        disabled && "cursor-not-allowed opacity-60",
      )}
    >
      <input {...getInputProps()} />
      <Icon icon={PlusIcon} size="lg" tone="muted" />
    </div>
  );
}