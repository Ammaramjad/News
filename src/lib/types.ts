export type CmsRelation<T> = number | string | T | null | undefined

export type Media = {
  alt?: string
  url?: string
  sizes?: {
    card?: {
      url?: string
    }
    hero?: {
      url?: string
    }
  }
}

export type Category = {
  id: number | string
  color?: string
  name: string
  slug: string
}

export type Source = {
  id: number | string
  logoUrl?: string
  name: string
  rssUrl?: string
  siteUrl?: string
  slug: string
}

export type Author = {
  id: number | string
  name: string
  slug: string
}

export type Tag = {
  id: number | string
  name: string
  slug: string
}

export type Article = {
  id: number | string
  author?: CmsRelation<Author>
  category?: CmsRelation<Category>
  content: string
  createdAt?: string
  duplicateOf?: CmsRelation<Article>
  externalImageUrl?: string
  externalUrl?: string
  image?: CmsRelation<Media>
  isFeatured?: boolean
  publishedAt: string
  slug: string
  source?: CmsRelation<Source>
  summary: string
  tags?: Array<CmsRelation<Tag>>
  title: string
  updatedAt?: string
  views?: number
}

export type ArticleSearchParams = {
  category?: string
  date?: string
  keyword?: string
  source?: string
}
