import { getPayloadClient } from './payload'
import { relationId } from './relations'
import { sortByTrending } from './trending'
import type { Article, ArticleSearchParams, Category, Source, Tag } from './types'

type Where = Record<string, unknown>

type FindArgs = {
  collection: string
  depth?: number
  limit?: number
  page?: number
  sort?: string
  where?: Where
}

type FindResult<T> = {
  docs: T[]
  page?: number
  totalDocs: number
  totalPages?: number
}

type FindFn = <T>(args: FindArgs) => Promise<FindResult<T>>
type FindByIDFn = <T>(args: { collection: string; depth?: number; id: number | string }) => Promise<T>
type UpdateFn = <T>(args: {
  collection: string
  data: Record<string, unknown>
  id: number | string
}) => Promise<T>

const getFind = async () => {
  const payload = await getPayloadClient()
  return payload.find as unknown as FindFn
}

export const getCategories = async () => {
  const find = await getFind()
  const categories = await find<Category>({
    collection: 'categories',
    limit: 50,
    sort: 'name'
  })

  return categories.docs
}

export const getSources = async () => {
  const find = await getFind()
  const sources = await find<Source>({
    collection: 'sources',
    limit: 50,
    sort: 'name'
  })

  return sources.docs
}

export const getTags = async () => {
  const find = await getFind()
  const tags = await find<Tag>({
    collection: 'tags',
    limit: 80,
    sort: 'name'
  })

  return tags.docs
}

export const getArticles = async (limit = 18) => {
  const find = await getFind()
  const articles = await find<Article>({
    collection: 'articles',
    depth: 2,
    limit,
    sort: '-publishedAt',
    where: {
      publishedAt: {
        less_than_equal: new Date().toISOString()
      }
    }
  })

  return articles.docs
}

export const getFeaturedArticles = async () => {
  const find = await getFind()
  const articles = await find<Article>({
    collection: 'articles',
    depth: 2,
    limit: 5,
    sort: '-publishedAt',
    where: {
      isFeatured: {
        equals: true
      }
    }
  })

  return articles.docs
}

export const getArticleBySlug = async (slug: string) => {
  const find = await getFind()
  const result = await find<Article>({
    collection: 'articles',
    depth: 2,
    limit: 1,
    where: {
      slug: {
        equals: slug
      }
    }
  })

  return result.docs[0] || null
}

export const incrementArticleViews = async (article: Article) => {
  const payload = await getPayloadClient()
  const update = payload.update as unknown as UpdateFn

  return update<Article>({
    collection: 'articles',
    data: {
      views: (article.views || 0) + 1
    },
    id: article.id
  })
}

export const getTrendingArticles = async (limit = 8, categorySlug?: string) => {
  const articles = await getArticles(40)
  return sortByTrending(articles, categorySlug).slice(0, limit)
}

const resolveFilterId = async (collection: 'categories' | 'sources', slug?: string) => {
  if (!slug) {
    return undefined
  }

  const find = await getFind()
  const result = await find<Category | Source>({
    collection,
    limit: 1,
    where: {
      slug: {
        equals: slug
      }
    }
  })

  return result.docs[0]?.id
}

const dateWhere = (date?: string) => {
  if (!date || date === 'any') {
    return undefined
  }

  const now = new Date()
  const since = new Date(now)

  if (date === 'day') {
    since.setDate(now.getDate() - 1)
  } else if (date === 'week') {
    since.setDate(now.getDate() - 7)
  } else if (date === 'month') {
    since.setMonth(now.getMonth() - 1)
  } else {
    return undefined
  }

  return {
    greater_than_equal: since.toISOString()
  }
}

export const searchArticles = async (params: ArticleSearchParams, page = 1) => {
  const [categoryId, sourceId] = await Promise.all([
    resolveFilterId('categories', params.category),
    resolveFilterId('sources', params.source)
  ])
  const and: Where[] = []

  if (params.keyword) {
    and.push({
      or: [
        {
          title: {
            like: params.keyword
          }
        },
        {
          summary: {
            like: params.keyword
          }
        },
        {
          content: {
            like: params.keyword
          }
        }
      ]
    })
  }

  if (categoryId) {
    and.push({
      category: {
        equals: categoryId
      }
    })
  }

  if (sourceId) {
    and.push({
      source: {
        equals: sourceId
      }
    })
  }

  const publishedDateWhere = dateWhere(params.date)
  if (publishedDateWhere) {
    and.push({
      publishedAt: publishedDateWhere
    })
  }

  const find = await getFind()
  return find<Article>({
    collection: 'articles',
    depth: 2,
    limit: 12,
    page,
    sort: '-publishedAt',
    where: and.length
      ? {
          and
        }
      : undefined
  })
}

export const getRelatedArticles = async (article: Article) => {
  const find = await getFind()
  const category = relationId(article.category)
  const related = await find<Article>({
    collection: 'articles',
    depth: 2,
    limit: 4,
    sort: '-publishedAt',
    where: {
      and: [
        {
          id: {
            not_equals: article.id
          }
        },
        {
          category: {
            equals: category
          }
        }
      ]
    }
  })

  return related.docs
}

export const findArticleByID = async (id: number | string) => {
  const payload = await getPayloadClient()
  const findByID = payload.findByID as unknown as FindByIDFn

  return findByID<Article>({
    collection: 'articles',
    depth: 2,
    id
  })
}
