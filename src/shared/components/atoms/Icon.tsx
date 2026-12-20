import type { ComponentProps, ComponentType, SVGProps } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const iconVariants = cva("inline-flex shrink-0 items-center justify-center", {
  variants: {
    variant: {
      plain: "",
      filled:
        "size-9 rounded-(--radius-control) bg-primary text-(--color-text-title)",
      outline: "size-12 border border-primary text-primary", 
      
    },
    size: {
      md: "[&>svg]:size-5",
      lg: "[&>svg]:size-6",
       xl: "[&>svg]:size-13",
    },
     tone: {
      inherit: "",
      gold: "text-(--color-text-gold)",
      muted: "text-(--color-text-description)",

    },
  },
  defaultVariants: {
    variant: "plain",
    size: "md",
  },
})

type IconProps = Omit<ComponentProps<"span">, "children"> &
  VariantProps<typeof iconVariants> & {
    icon: ComponentType<SVGProps<SVGSVGElement>>
    label?: string
  }

function Icon({
  icon: IconSvg,
  label,
  variant,
  size,
  className,
  tone,
  ...props
}: IconProps) {
  const a11yProps = label
    ? { role: "img", "aria-label": label }
    : { "aria-hidden": true }

  return (
    <span
      className={cn(iconVariants({ variant, size, tone }), className)}
      {...a11yProps}
      {...props}
    >
      <IconSvg aria-hidden="true" />
    </span>
  )
}

export { Icon, iconVariants }