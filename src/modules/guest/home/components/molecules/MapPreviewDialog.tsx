"use client"

import NextImage from "next/image"
import { Button } from "@/shared/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog"
import { mapPreview } from "@/assets/images/images"

type MapPreviewDialogProps = {
  triggerLabel: string
  title: string
  imageAlt: string
  closeLabel: string
}

function MapPreviewDialog({
  triggerLabel,
  title,
  imageAlt,
  closeLabel,
}: MapPreviewDialogProps) {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="gold-outline" size="xl" />}>
        {triggerLabel}
      </DialogTrigger>

      <DialogContent
        closeLabel={closeLabel}
        className="aspect-square w-[min(1052px,calc(100vw-2rem),calc(100dvh-4rem))] max-w-none gap-0 overflow-hidden p-0 sm:max-w-none"
      >
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <NextImage
          src={mapPreview}
          alt={imageAlt}
          sizes="(min-width: 1100px) 1052px, 100vw"
          className="size-full object-cover"
        />
      </DialogContent>
    </Dialog>
  )
}

export { MapPreviewDialog }