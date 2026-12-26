import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "group/button cursor-pointer inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/80",
        outline:
          "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        link: "text-primary underline-offset-4 hover:underline",
        "gold-outline":
          "border-primary bg-background text-(--color-text-title) hover:bg-primary aria-expanded:bg-primary",
        chip:
          "border-[0.5px] ds-bg-surface-light text-secondary hover:ds-bg-surface-light-hover hover:ds-text-light  aria-pressed:border-primary aria-pressed:bg-secondary aria-pressed:ds-text-light aria-pressed:hover:bg-secondary",
         "icon-soft":
          "ds-bg-surface-light ds-text-error-notification hover:ds-bg-surface-light-hover",
        navygold:
          "border ds-border-primary ds-bg-blue-dark text-white drop-shadow-[0_4px_2px_rgba(0,0,0,0.25)] transition-all duration-300 ease-out hover:border-(--blue-dark) hover:bg-(--gold-dark-hover)",
          navy: "bg-(--blue-dark-hover) text-(--gold-light) hover:bg-(--blue-dark-active) ",
          overlay: "bg-(--color-bg-overlay) text-white hover:bg-(--blue-dark-hover)",
          "step-next": "border-primary bg-(--blue-dark-hover) text-(--blue-light-hover) hover:bg-(--blue-dark-active)",
"step-prev": "border-primary! bg-(--color-bg-step-prev) text-(--color-text-description) hover:bg-(--gold-light-hover)",
      },
      size: {
        default:
          "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2",
        xl: "h-auto rounded-(--radius-control) px-12 py-3 text-base leading-6 font-bold",
        icon: "size-8",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-9",
        chip: "h-11.5 rounded-(--radius-xl) px-4.5 py-1.75 text-(length:--text-body-lg) leading-[1.1] font-bold",
        "icon-xl": "size-11 rounded-(--radius-control) [&_svg:not([class*='size-'])]:size-6",
        cta: "h-12 gap-2 rounded-(--radius-control) px-6! text-base! font-bold!",
step: "h-12 w-full gap-2 rounded-(--radius-control) px-6 text-base font-bold sm:w-auto sm:min-w-35.5",        
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}


export { Button, buttonVariants }
