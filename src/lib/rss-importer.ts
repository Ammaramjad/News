import Parser from 'rss-parser'

import { ensureSlug } from './slug'
import { isLikelyDuplicateTitle, titleSimilarity } from './similarity'
import type { Article, Category, Source } from './types'

type FindArgs = {
  collection: string
  depth?: number
  limit?: number
  sort?: string
  where?: Record<string, unknown>
}

type FindResult<T> = {
  docs: T[]
}

type CreateArgs = {
  collection: string
  data: Record<string, unknown>
}

type PayloadLike = {
  create: <T>(args: CreateArgs) => Promise<T>
  find: <T>(args: FindArgs) => Promise<FindResult<T>>
}

export type ImportResult = {
  created: number
  duplicates: Array<{
    existingId: number | string
    incomingTitle: string
    similarity: number
  }>
  errors: Array<{
    message: string
    source: string
  }>
  scanned: number
}

const parser = new Parser({
  customFields: {
    item: [
      ['media:content', 'mediaContent'],
      ['media:thumbnail', 'mediaThumbnail']
    ]
  }
})

const stripHtml = (value?: string) =>
  (value || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const itemImageUrl = (item: Parser.Item & Record<string, unknown>) => {
  const enclosure = item.enclosure?.url
  if (enclosure) {
    return enclosure
  }

  const mediaContent = item.mediaContent
  if (typeof mediaContent === 'object' && mediaContent !== null && 'url' in mediaContent) {
    return String(mediaContent.url)
  }

  const mediaThumbnail = item.mediaThumbnail
  if (typeof mediaThumbnail === 'object' && mediaThumbnail !== null && 'url' in mediaThumbnail) {
    return String(mediaThumbnail.url)
  }

  return undefined
}

const getOrCreateGeneralCategory = async (payload: PayloadLike) => {
  const existing = await payload.find<Category>({
    collection: 'categories',
    limit: 1,
    where: {
      slug: {
        equals: 'general'
      }
    }
  })

  if (existing.docs[0]) {
    return existing.docs[0]
  }

  return payload.create<Category>({
    collection: 'categories',
    data: {
      color: '#2563eb',
      description: 'General top stories and breaking news.',
      name: 'General',
      slug: 'general'
    }
  })
}

const recentArticles = async (payload: PayloadLike) => {
  const result = await payload.find<Article>({
    collection: 'articles',
    depth: 0,
    limit: 250,
    sort: '-publishedAt'
  })

  return result.docs
}

export const importRssFeeds = async (payloadInput: unknown): Promise<ImportResult> => {
  const payload = payloadInput as PayloadLike
  const result: ImportResult = {
    created: 0,
    duplicates: [],
    errors: [],
    scanned: 0
  }

  const [sources, generalCategory, existingArticles] = await Promise.all([
    payload.find<Source>({
      collection: 'sources',
      limit: 100,
      sort: 'name'
    }),
    getOrCreateGeneralCategory(payload),
    recentArticles(payload)
  ])

  const sourcesWithFeeds = sources.docs.filter((source) => source.rssUrl)

  for (const source of sourcesWithFeeds) {
    try {
      const feed = await parser.parseURL(source.rssUrl as string)

      for (const item of feed.items.slice(0, 15)) {
        result.scanned += 1

        if (!item.title || !item.link) {
          continue
        }

        const duplicate = existingArticles
          .map((article) => ({
            article,
            similarity: titleSimilarity(item.title || '', article.title)
          }))
          .sort((first, second) => second.similarity - first.similarity)[0]

        if (duplicate && isLikelyDuplicateTitle(item.title, duplicate.article.title)) {
          result.duplicates.push({
            existingId: duplicate.article.id,
            incomingTitle: item.title,
            similarity: Number(duplicate.similarity.toFixed(2))
          })
          continue
        }

        const publishedAt =
          item.isoDate || item.pubDate ? new Date(item.isoDate || item.pubDate || '').toISOString() : new Date().toISOString()
        const summary = stripHtml(item.contentSnippet || item.summary || item.content || item.title)
        const titleSlug = ensureSlug(`${item.title}-${new Date(publishedAt).getTime()}`)
        const encodedContent = (item as unknown as Record<string, string | undefined>)['content:encoded']

        const created = await payload.create<Article>({
          collection: 'articles',
          data: {
            category: generalCategory.id,
            content: stripHtml(item.content || encodedContent || summary),
            externalImageUrl: itemImageUrl(item as unknown as Parser.Item & Record<string, unknown>),
            externalUrl: item.link,
            publishedAt,
            slug: titleSlug,
            source: source.id,
            summary: summary.slice(0, 420),
            title: item.title,
            views: 0
          }
        })

        existingArticles.push(created)
        result.created += 1
      }
    } catch (error) {
      result.errors.push({
        message: error instanceof Error ? error.message : 'Unknown import error',
        source: source.name
      })
    }
  }

  return result
}
