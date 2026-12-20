import { useTranslations } from "next-intl"
import { FilterChips } from "@/modules/user/favorites/components/molecules/FilterChips"
import { Text } from "@/shared/components/atoms/Text"
import { FAVORITES_FILTERS } from "@/modules/user/favorites/utils/data"
import type { FavoritesToolbarProps } from "@/modules/user/favorites/types/types"

function FavoritesToolbar({ filter, onFilterChange, count }: FavoritesToolbarProps) {
  const t = useTranslations("favorites")
  const options = FAVORITES_FILTERS.map((value) => ({
    value,
    label: t(`filters.${value}`),
  }))

  return (
        <div className="sm:flex-row flex-col flex  gap-(--space-md) items-center justify-between">

      <FilterChips
        options={options}
        value={filter}
        onValueChange={onFilterChange}
        label={t("filtersLabel")}
      />
      <Text size="lg" weight="semibold" aria-live="polite">
        {t.rich("count", {
          count,
          number: (chunks) => <span className="text-(length:--text-count)">{chunks}</span>,
        })}
      </Text>
    </div>
  )
}

export { FavoritesToolbar }