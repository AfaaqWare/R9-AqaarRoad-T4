import { getTranslations } from "next-intl/server"
import { getPageSeo } from "@/core/seo/getPageSeo"
import { Title } from "@/shared/components/atoms/Title"
import { FavoritesView } from "@/modules/user/favorites/components/organisms/FavoritesView"

export function generateMetadata() {
  return getPageSeo("favorites", { noIndex: true })
}

export default async function FavoritesPage() {
  const t = await getTranslations("favorites")

  return (
    <main className="bg-(--color-bg-secondary)">
      <div className="max-w-(--container-width) mx-auto flex w-full flex-1 flex-col gap-(--space-section) px-4 py-(--space-section)">
      <Title as="h1" className="sr-only">
        {t("title")}
      </Title>
      <FavoritesView />
      </div>
    </main>
  )
}
