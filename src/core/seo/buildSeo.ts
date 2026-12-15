import type { Metadata } from "next"
import type { SeoProps } from "./seo.types"

export function buildSeo({ title, description, keywords, noIndex }: SeoProps): Metadata {
  return {
    title,
    ...(description && { description }),
    ...(keywords && { keywords }),
    robots: noIndex ? "noindex, nofollow" : "index, follow",
  }
}