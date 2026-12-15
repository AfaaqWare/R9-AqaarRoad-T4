export type SeoProps = {
  title: string
  description?: string
  keywords?: string[]
  noIndex?: boolean
}

export type PageSeoOptions = Omit<SeoProps, "title" | "description">