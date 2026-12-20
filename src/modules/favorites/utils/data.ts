import type { FavoritesFilter } from "@/modules/user/favorites/types/types"

export const FAVORITES_FILTERS = [
  "all",
  "apartment",
  "villa",
  "office",
] as const satisfies readonly FavoritesFilter[]



