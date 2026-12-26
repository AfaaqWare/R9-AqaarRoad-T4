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
      xs: "text-(length:--text-xs) leading-[1.5]",
      sm: "text-(length:--text-sm) leading-[1.5]",
    },
    tone: {
      default: "text-(--color-text-description)",
      light: "text-(--color-text-light)",
      gold: "text-(--gold-normal)",
      goldText: "text-(--color-text-gold)",
      title: "text-(--color-text-title)",
      error: "text-(--color-error)",
    },
    weight: {
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
      regular: "font-normal",
    },
    leading: {
  title: "leading-(--leading-title)",
},
  },
  defaultVariants: {
    size: "lg",
    tone: "default",
    weight: "medium",
  },
});

function Text({ as: Tag = "p", size, tone, weight, leading,className, ...props }: TextProps) {
  return <Tag className={cn(textVariants({ size, tone, weight ,leading}), className)} {...props} />;
}
export { Text, textVariants };
