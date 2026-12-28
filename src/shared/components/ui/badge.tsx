import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const badgeVariants = cva(
  "group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden  border border-transparent  whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
        secondary:
          "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
        destructive:
          "bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/20",
        outline:
          "border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground",
        ghost:
          "hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
        link: "text-primary underline-offset-4 hover:underline",
        gold: "bg-(--color-badge-gold-bg) text-secondary shadow-(--shadow-badge)",
        verified: "ds-bg-done ds-text-light ds-shadow-verified-badge",
        price: "border-[0.5px] border-secondary ds-bg-surface-light text-(--color-text-title)",
        "gold-dark": "bg-(--gold-dark-hover) text-(--blue-light-hover)",
      },
   
    size:{
      default:"h-5 px-2 py-0.5 text-xs font-medium rounded-4xl",
      sm: "h-6 gap-1 rounded-(--radius-control) px-3 py-1 text-xs leading-3 font-bold [&>svg]:size-3.5!",
      md: "rounded-(--radius-control) px-4 py-2 text-base leading-6 font-bold",
      lg: "rounded-(--radius-control) px-4 py-2.5 text-(length:--text-body-lg) leading-normal font-bold",
      xs: "h-5.5 rounded-full px-2.5 text-(length:--text-3xs) leading-none font-medium",
      

    },
     },
    defaultVariants: {
      variant: "default",
      size:"default"
    },
  }
)

function Badge({
  className,
  variant = "default",
  size="default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant ,size}), className),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
      size
    },
  })
}

export { Badge, badgeVariants }
