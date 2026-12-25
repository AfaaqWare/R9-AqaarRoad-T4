"use client";

import { useState, useSyncExternalStore } from "react";
import { readDraft, subscribeDraft, updateDraft } from "../utils/draftStorage";
import { getVideoUrlError } from "../utils/validateVideoUrl";
import type { VideoUrlError } from "@/modules/properties/types/addProperty.types";

const getSavedVideoUrl = () => readDraft().media.videoUrl ?? "";
const getServerVideoUrl = () => "";

export function useVideoUrl() {
  const videoUrl = useSyncExternalStore(subscribeDraft, getSavedVideoUrl, getServerVideoUrl);
  const [error, setError] = useState<VideoUrlError | null>(null);

  function setVideoUrl(value: string) {
    updateDraft((draft) => ({ ...draft, media: { ...draft.media, videoUrl: value } }));
    if (error) setError(getVideoUrlError(value)); 
  }

  function validate() {
    setError(getVideoUrlError(videoUrl));
  }

  return { videoUrl, setVideoUrl, error, validate };
}