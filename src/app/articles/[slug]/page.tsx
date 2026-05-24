import { format } from 'date-fns'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ArticleImage } from '@/components/ArticleImage'
import { PageShell } from '@/components/PageShell'
import { TrendingPanel } from '@/components/TrendingPanel'
import { articleImageUrl } from '@/lib/images'
import { getArticleBySlug, getCategories, getRelatedArticles, getTrendingArticles, incrementArticleViews } from '@/lib/news'
import { isObjectRelation } from '@/lib/relations'
import type { Author, Category, Source, Tag } from '@/lib/types'

export const dynamic = 'force-dynamic'

type ArticlePageProps = {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticleBySlug(slug)

  if (!article) {
    return {
      title: 'Article not found'
    }
  }

  const image = articleImageUrl(article, 'hero')

  return {
    description: article.summary,
    openGraph: {
      description: article.summary,
      images: image ? [{ url: image }] : undefined,
      publishedTime: article.publishedAt,
      title: article.title,
      type: 'article',
      url: `/articles/${article.slug}`
    },
    title: article.title
  }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)

  if (!article) {
    notFound()
  }

  await incrementArticleViews(article)

  const [categories, related, trending] = await Promise.all([
    getCategories(),
    getRelatedArticles(article),
    getTrendingArticles(8, isObjectRelation<Category>(article.category) ? article.category.slug : undefined)
  ])
  const source = isObjectRelation<Source>(article.source) ? article.source : null
  const category = isObjectRelation<Category>(article.category) ? article.category : null
  const author = isObjectRelation<Author>(article.author) ? article.author : null
  const tags = (article.tags || []).filter(isObjectRelation<Tag>)

  return (
    <PageShell categories={categories} rightRail={<TrendingPanel articles={trending} />}>
      <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <ArticleImage article={article} className="h-64 w-full sm:h-96" priority size="hero" />

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-slate-500">
            {category ? (
              <Link
                className="rounded-full bg-blue-50 px-3 py-1 text-blue-700"
                href={`/search?category=${category.slug}`}
                style={{ color: category.color || undefined }}
              >
                {category.name}
              </Link>
            ) : null}
            {source ? <span>{source.name}</span> : null}
            <span aria-hidden>•</span>
            <time dateTime={article.publishedAt}>{format(new Date(article.publishedAt), 'MMM d, yyyy h:mm a')}</time>
          </div>

          <h1 className="mt-5 max-w-4xl text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl">{article.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{article.summary}</p>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-slate-500">
            {author ? <span>By {author.name}</span> : null}
            <span>{(article.views || 0) + 1} views</span>
            {article.externalUrl ? (
              <a className="font-medium text-blue-700 hover:text-blue-800" href={article.externalUrl} rel="noreferrer" target="_blank">
                Original source
              </a>
            ) : null}
          </div>

          <div className="mt-8 max-w-3xl space-y-5 text-lg leading-8 text-slate-800">
            {article.content.split(/\n+/).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {tags.length ? (
            <div className="mt-8 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Link
                  className="rounded-full border border-slate-200 px-3 py-1 text-sm font-medium text-slate-600 hover:border-blue-200 hover:text-blue-700"
                  href={`/search?keyword=${encodeURIComponent(tag.name)}`}
                  key={tag.id}
                >
                  #{tag.name}
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </article>

      {related.length ? (
        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-950">More in {category?.name || 'this topic'}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {related.map((item) => (
              <Link className="rounded-2xl bg-slate-50 p-4 font-semibold text-slate-900 hover:text-blue-700" href={`/articles/${item.slug}`} key={item.id}>
                {item.title}
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </PageShell>
  )
}
