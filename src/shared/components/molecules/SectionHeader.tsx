import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Badge } from "@/shared/components/ui/badge"
import { Title } from "@/shared/components/atoms/Title"
import { Text } from "@/shared/components/atoms/Text"
import { SectionHeaderProps } from "@/shared/types/types"

export const sectionHeaderVariants = cva("flex flex-col", {
  variants: {
    align: {
      start: "items-start text-start",
      center: "items-center text-center",
    },
    size: {
      lg: "gap-(--space-xl)",
      sm: "gap-(--space-md)",
    },
  },
  defaultVariants: {
    align: "start",
    size: "lg",
  },
})

const contentBySize = {
  lg: { title: "md", text: { size: "xl" } },
  sm: { title: "2xs", text: { size: "md", weight: "regular", leading: "title" } },
} as const



  function SectionHeader({ title, titleId, titleAs = "h2", badge, description, align, size, className, ...props }: SectionHeaderProps) {

  const content = contentBySize[size ?? "lg"]

  return (
    <div className={cn(sectionHeaderVariants({ align, size }), className)} {...props}>
      {badge && (
        <Badge variant="gold" size="lg">
          {badge}
        </Badge>
      )}
      <Title as={titleAs} id={titleId} size={content.title}>
        {title}
      </Title>
      {description && <Text {...content.text}>{description}</Text>}
    </div>
  )
}

export { SectionHeader }

