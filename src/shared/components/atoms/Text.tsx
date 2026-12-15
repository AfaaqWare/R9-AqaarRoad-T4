import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { TextElement } from "@/shared/types/types";

type TextProps = ComponentProps<"p"> &
  VariantProps<typeof textVariants> & {
    as?: TextElement;
  };

const textVariants = cva("", {
  variants: {
    size: {
      xl: "text-(length:--text-body-xl) leading-[1.3]",
      lg: "text-(length:--text-body-lg) leading-[1.42]",
      md: "text-(length:--text-base) leading-[1.6]",
    },
    tone: {
      default: "text-(--color-text-description)",
      light: "text-(--color-text-light)",
      gold: "text-(--gold-normal)",
      title: "text-(--color-text-title)",
    },
    weight: {
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
    },
  },
  defaultVariants: {
    size: "lg",
    tone: "default",
    weight: "medium",
  },
});

function Text({ as: Tag = "p", size, tone, weight, className, ...props }: TextProps) {
  return <Tag className={cn(textVariants({ size, tone, weight }), className)} {...props} />;
}
export { Text, textVariants };
