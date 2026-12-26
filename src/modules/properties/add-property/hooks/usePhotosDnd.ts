"use client";

import {
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { useTranslations } from "next-intl";
import type { UsePhotosDndOptions } from "@/modules/properties/types/addProperty.types";

export function usePhotosDnd({ photos, onReorder }: UsePhotosDndOptions) {
  const t = useTranslations("addProperty.stepThree.uploaded.dnd");

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const itemIds = photos.map((photo) => photo.id);
  const positionOf = (id: string | number) => itemIds.indexOf(String(id)) + 1;

  const announcements: Announcements = {
    onDragStart: ({ active }) => t("pickedUp", { position: positionOf(active.id) }),
    onDragOver: ({ active, over }) =>
      over ? t("movedOver", { from: positionOf(active.id), to: positionOf(over.id) }) : undefined,
    onDragEnd: ({ active, over }) =>
      over ? t("dropped", { from: positionOf(active.id), to: positionOf(over.id) }) : undefined,
    onDragCancel: ({ active }) => t("cancelled", { position: positionOf(active.id) }),
  };

  function handleDragEnd({ active, over }: DragEndEvent) {
    if (over && active.id !== over.id) onReorder(String(active.id), String(over.id));
  }

  return {
    sensors,
    itemIds,
    handleDragEnd,
    accessibility: { announcements, screenReaderInstructions: { draggable: t("instructions") } },
  };
}