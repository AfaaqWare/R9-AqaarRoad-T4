
  "use client";

import dynamic from "next/dynamic";
import { cva } from "class-variance-authority";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { Icon } from "@/shared/components/atoms/Icon";
import { Text } from "@/shared/components/atoms/Text";
import type { EmptyStateProps } from "@/shared/types/types";

const Player = dynamic(
  () => import("@lottiefiles/react-lottie-player").then((mod) => mod.Player),
  { ssr: false },
);

const emptyStateVariants = cva("flex flex-col items-center justify-center text-center", {
  variants: {
    variant: {
      default: "min-h-[60vh]",
      bordered:
        "mx-auto min-h-57 w-full max-w-(--width-empty-state) rounded-(--radius-lg) border border-dashed ds-border-empty-state px-(--space-md) py-(--space-3xl)",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export default function EmptyState({
  variant,
  icon,
  title,
  message,
  action,
  className,
}: EmptyStateProps) {
  const t = useTranslations("ui-state");
  const text = message ?? (title ? undefined : t("empty.default"));

  return (
    <div role="status" className={cn(emptyStateVariants({ variant }), className)}>
      {icon ? (
        <Icon icon={icon} size="xl" className="text-(--color-text-description)" />
      ) : (
        <Player autoplay loop src="/assets/lottie/No-Data.json" className="h-48 w-48" />
      )}

      {title && (
        <Text size="xl" weight="bold" className="mt-3.5">
          {title}
        </Text>
      )}

      {text && <p className="mt-4 text-muted-foreground">{text}</p>}

      {action && <div className="mt-(--space-xl)">{action}</div>}
    </div>
  );
}