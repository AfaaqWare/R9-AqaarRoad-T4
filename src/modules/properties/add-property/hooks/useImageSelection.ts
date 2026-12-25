"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { FileRejection } from "react-dropzone";
import { toast } from "sonner";
import { compressImage } from "../utils/compressImage";
import type { UseImageSelectionOptions } from "@/modules/properties/types/addProperty.types";
import { MAX_IMAGE_SIZE_MB, MAX_IMAGES } from "../utils/constants";

function namesWithError(rejections: FileRejection[], code: string) {
  return rejections.filter((r) => r.errors.some((e) => e.code === code)).map((r) => r.file.name);
}

export function useImageSelection({ remainingSlots, onImagesReady }: UseImageSelectionOptions) {
  const t = useTranslations("addProperty.stepThree.dropzone.errors");
  const locale = useLocale();
  const [isProcessing, setIsProcessing] = useState(false);
  const formatList = (names: string[]) => new Intl.ListFormat(locale).format(names);

  function reportRejections(rejections: FileRejection[]) {
    const tooLarge = namesWithError(rejections, "file-too-large");
    const invalidType = namesWithError(rejections, "file-invalid-type");
    if (tooLarge.length) toast.error(t("tooLarge", { maxSize: MAX_IMAGE_SIZE_MB, names: formatList(tooLarge) }));
    if (invalidType.length) toast.error(t("invalidType", { names: formatList(invalidType) }));
  }

  async function handleDrop(accepted: File[], rejections: FileRejection[]) {
    reportRejections(rejections);

    const allowed = accepted.slice(0, remainingSlots);
    const skipped = accepted.length - allowed.length;
    if (skipped > 0) toast.error(t("tooMany", { max: MAX_IMAGES, count: skipped }));
    if (allowed.length === 0) return;

    setIsProcessing(true);
    try {
      const results = await Promise.allSettled(allowed.map(compressImage));
      const ready = results.flatMap((r) => (r.status === "fulfilled" ? [r.value] : []));
      if (ready.length < allowed.length) toast.error(t("processingFailed"));
      onImagesReady(ready);
    } finally {
      setIsProcessing(false);
    }
  }

  return { handleDrop, isProcessing };
}