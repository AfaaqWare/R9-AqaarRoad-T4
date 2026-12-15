import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProfileAvatarProps {
  src?: string;
  initials?: string;
  alt: string;
  size?: "sm" | "md";
  isOnline?: boolean;
}

export function ProfileAvatar({
  src,
  initials,
  alt,
  size = "md",
  isOnline = false,
}: ProfileAvatarProps) {
  const dimensions = size === "sm" ? 36 : 44;
  const sizeClass = size === "sm" ? "size-9 text-xs" : "size-11 text-sm";

  return (
    <div className={cn("relative shrink-0", sizeClass)}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          width={dimensions}
          height={dimensions}
          className="size-full rounded-full object-cover border ds-border-muted"
        />
      ) : (
        <div className="size-full rounded-full ds-bg-disabled ds-text-secondary font-bold flex items-center justify-center border ds-border-alt">
          {initials}
        </div>
      )}

      {isOnline && (
        <span
          aria-label="متصل الآن"
          className="absolute bottom-0 inset-s-0 size-2.5 rounded-full ds-bg-success ring-2 ring-background"
        />
      )}
    </div>
  );
}
