import type { Article, Category } from './types'
import { isObjectRelation } from './relations'

const MS_PER_HOUR = 1000 * 60 * 60

export const trendingScore = (article: Article, categorySlug?: string): number => {
  const views = Math.max(article.views || 0, 0)
  const publishedAt = article.publishedAt ? new Date(article.publishedAt).getTime() : Date.now()
  const ageHours = Math.max((Date.now() - publishedAt) / MS_PER_HOUR, 1)
  const recencyBoost = 96 / (ageHours + 8)
  const categoryBoost =
    categorySlug && isObjectRelation<Category>(article.category) && article.category.slug === categorySlug
      ? 1.2
      : 1

  return (views * 0.72 + recencyBoost * 18 + (article.isFeatured ? 24 : 0)) * categoryBoost
}

export const sortByTrending = (articles: Article[], categorySlug?: string): Article[] =>
  [...articles].sort((first, second) => trendingScore(second, categorySlug) - trendingScore(first, categorySlug))
