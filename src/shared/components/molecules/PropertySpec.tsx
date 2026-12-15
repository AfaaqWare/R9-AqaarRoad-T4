import { Text } from "@/shared/components/atoms/Text"
import { Icon } from "@/shared/components/atoms/Icon"
import type {  PropertySpecProps } from "@/shared/types/types"

export function PropertySpec({ icon, label }: PropertySpecProps) {
  return (
    <li className="flex items-center gap-(--space-xs)">
      <Icon icon={icon} size="md"  className="text-(--color-text-gold)" />
      <Text as="span" size="md" tone="title" weight="semibold">
        {label}
      </Text>
    </li>
  )
}