import { isObjectRelation } from './relations'
import type { Article, Media } from './types'

export const articleImageUrl = (article: Article, size: 'card' | 'hero' = 'card') => {
  if (isObjectRelation<Media>(article.image)) {
    return article.image.sizes?.[size]?.url || article.image.url
  }

  return article.externalImageUrl
}

export const articleImageAlt = (article: Article) => {
  if (isObjectRelation<Media>(article.image)) {
    return article.image.alt || article.title
  }

  return article.title
}
