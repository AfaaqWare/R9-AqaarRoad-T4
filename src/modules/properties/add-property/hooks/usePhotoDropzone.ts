"use client";

import { useDropzone } from "react-dropzone";
import { useImageSelection } from "./useImageSelection";
import { ACCEPTED_IMAGE_TYPES, MAX_IMAGE_SIZE_BYTES } from "../utils/constants";
import type { PhotoDropzoneProps } from "@/modules/properties/types/addProperty.types";

export function usePhotoDropzone({ remainingSlots, onImagesReady }: PhotoDropzoneProps) {
  const { handleDrop, isProcessing } = useImageSelection({ remainingSlots, onImagesReady });
  const disabled = isProcessing || remainingSlots <= 0;

  const dropzone = useDropzone({
    accept: ACCEPTED_IMAGE_TYPES,
    maxSize: MAX_IMAGE_SIZE_BYTES,
    onDrop: handleDrop,
    disabled,
  });

  return { ...dropzone, isProcessing, disabled };
}