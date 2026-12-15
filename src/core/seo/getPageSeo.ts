import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import { buildSeo } from "./buildSeo"
import type { PageSeoOptions } from "./seo.types"

export async function getPageSeo(namespace: string, options: PageSeoOptions = {}): Promise<Metadata> {
  const t = await getTranslations(`${namespace}.meta`)

  return buildSeo({
    title: t("title"),
    description: t.has("description") ? t("description") : undefined,
    ...options,
  })
}