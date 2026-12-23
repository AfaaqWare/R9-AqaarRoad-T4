"use client";

import Image from "next/image";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { CloseIcon } from "@/assets/icons/icons";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import type { SortablePhotoTileProps } from "@/modules/properties/types/addProperty.types";

export function SortablePhotoTile({ photo, index, isPrimary, onRemove }: SortablePhotoTileProps) {
  const t = useTranslations("addProperty.stepThree.uploaded");
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: photo.id });

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn(
        "ds-bg-photo-placeholder relative aspect-video overflow-hidden rounded-(--radius-control)",
        isDragging && "z-10 opacity-80",
      )}
    >
      <div
        {...attributes}
        {...listeners}
        aria-label={t("photoLabel", { index: index + 1 })}
        className="size-full cursor-grab touch-none active:cursor-grabbing"
      >
        <Image src={photo.previewUrl} alt="" fill unoptimized sizes="160px" className="object-cover" />
      </div>

      {isPrimary && (
        <Badge variant="gold-dark" size="xs" className="pointer-events-none absolute inset-s-1 top-2">
          {t("primary")}
        </Badge>
      )}

      <Button
        type="button"
        variant="overlay"
        size="icon-xs"
        onClick={() => onRemove(photo.id)}
        aria-label={t("remove", { index: index + 1 })}
        className="absolute inset-e-1 top-1"
      >
        <CloseIcon />
      </Button>
    </li>
  );
}