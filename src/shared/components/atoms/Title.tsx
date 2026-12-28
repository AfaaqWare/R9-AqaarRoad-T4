import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const titleVariants = cva("font-bold", {
  variants: {
    size: {
      xl: "text-(length:--title-xl) leading-(--leading-tight)",
      md: "text-(length:--title-md) leading-(--leading-title)",
      sm: "text-(length:--title-sm) leading-(--leading-title)",
      xs: "text-(length:--title-xs) leading-[1.1]",
      "2xs": "text-(length:--title-2xs) leading-(--leading-title)",
    },

    tone: {
      default: "text-(--color-text-title)",
      panel: "text-(--color-text-panel)",
    },
  },
  defaultVariants: {
    size: "md",
    tone: "default",
  },
});

type TitleLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

type TitleProps = ComponentProps<"h2"> &
  VariantProps<typeof titleVariants> & {
    as: TitleLevel;
  };

function Title({ as: Tag, size, tone, className, ...props }: TitleProps) {
  return <Tag className={cn(titleVariants({ size, tone }), className)} {...props} />;
}

export { Title, titleVariants };
