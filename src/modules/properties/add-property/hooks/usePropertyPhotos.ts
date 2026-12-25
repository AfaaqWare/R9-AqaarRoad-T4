"use client";

import { useEffect, useRef, useState } from "react";
import { arrayMove } from "@dnd-kit/sortable";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { readDraft, updateDraft } from "../utils/draftStorage";
import { deleteOrphanPhotos, deletePhotos, loadPhotos, savePhotos } from "../utils/photoStorage";
import type { PropertyPhoto } from "@/modules/properties/types/addProperty.types";

function createPreview(urls: Map<string, string>, id: string, file: Blob): PropertyPhoto {
  const previewUrl = URL.createObjectURL(file);
  urls.set(id, previewUrl);
  return { id, previewUrl };
}

function persistOrder(photos: PropertyPhoto[]) {
  updateDraft((draft) => ({ ...draft, media: { ...draft.media, imageIds: photos.map((p) => p.id) } }));
}

export function usePropertyPhotos() {
  const t = useTranslations("addProperty.stepThree.dropzone.errors");
  const [photos, setPhotos] = useState<PropertyPhoto[]>([]);
  const [isRestoring, setIsRestoring] = useState(true);
  const urlsRef = useRef(new Map<string, string>());

  useEffect(() => {
    let cancelled = false;
    const urls = urlsRef.current;

    async function restore() {
      try {
        const { imageIds } = readDraft().media;
        await deleteOrphanPhotos(imageIds);
        const files = await loadPhotos(imageIds);
        if (cancelled) return;

        const restored = imageIds.flatMap((id, i) => {
          const file = files[i];
          return file ? [createPreview(urls, id, file)] : [];
        });
        if (restored.length !== imageIds.length) persistOrder(restored);
        setPhotos(restored);
      } finally {
        if (!cancelled) setIsRestoring(false);
      }
    }

    restore();
    return () => {
      cancelled = true;
      urls.forEach((url) => URL.revokeObjectURL(url));
      urls.clear();
    };
  }, []);

  async function addPhotos(files: File[]) {
    const entries = files.map((file) => [crypto.randomUUID(), file] as [string, File]);
    try {
      await savePhotos(entries);
    } catch {
      toast.error(t("storageFailed"));
      return;
    }
    const next = [...photos, ...entries.map(([id, file]) => createPreview(urlsRef.current, id, file))];
    setPhotos(next);
    persistOrder(next);
  }

  function removePhoto(id: string) {
    const next = photos.filter((p) => p.id !== id);
    setPhotos(next);
    persistOrder(next);
    deletePhotos([id]);

    const url = urlsRef.current.get(id);
    if (url) URL.revokeObjectURL(url);
    urlsRef.current.delete(id);
  }

  function reorderPhotos(activeId: string, overId: string) {
    const from = photos.findIndex((p) => p.id === activeId);
    const to = photos.findIndex((p) => p.id === overId);
    if (from === -1 || to === -1) return;

    const next = arrayMove(photos, from, to);
    setPhotos(next);
    persistOrder(next);
  }

  return { photos, isRestoring, addPhotos, removePhoto, reorderPhotos };
}