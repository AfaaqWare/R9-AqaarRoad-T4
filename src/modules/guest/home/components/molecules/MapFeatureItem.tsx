import type { ComponentType, SVGProps } from "react"
import { Icon } from "@/shared/components/atoms/Icon"
import { Title } from "@/shared/components/atoms/Title"
import { Text } from "@/shared/components/atoms/Text"

type MapFeatureItemProps = {
  icon: ComponentType<SVGProps<SVGSVGElement>>
  title: string
  description: string
}

function MapFeatureItem({ icon, title, description }: MapFeatureItemProps) {
  return (
    <li className="flex items-start gap-(--space-md)">
      <Icon icon={icon} variant="filled" />
      <div className="flex flex-col gap-(--space-sm)">
        <Title as="h3" size="xs">
          {title}
        </Title>
        <Text tone="lightGold">{description}</Text>
      </div>
    </li>
  )
}

export { MapFeatureItem }