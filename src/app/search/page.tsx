import type { Metadata } from 'next'

import { ArticleCard } from '@/components/ArticleCard'
import { PageShell } from '@/components/PageShell'
import { SearchFilters } from '@/components/SearchFilters'
import { TrendingPanel } from '@/components/TrendingPanel'
import { getCategories, getSources, getTrendingArticles, searchArticles } from '@/lib/news'
import type { ArticleSearchParams } from '@/lib/types'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  description: 'Search news by keyword, category, source, and publish date.',
  title: 'Search'
}

type SearchPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

const firstValue = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value)

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams
  const filters: ArticleSearchParams = {
    category: firstValue(params.category),
    date: firstValue(params.date),
    keyword: firstValue(params.keyword),
    source: firstValue(params.source)
  }
  const page = Number(firstValue(params.page) || 1)

  const [categories, sources, results, trending] = await Promise.all([
    getCategories(),
    getSources(),
    searchArticles(filters, page),
    getTrendingArticles(8, filters.category)
  ])

  return (
    <PageShell categories={categories} rightRail={<TrendingPanel articles={trending} />}>
      <section className="space-y-5">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-700">Explore</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Search news</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Filter the archive by source, category, date, and keyword to find relevant coverage quickly.
          </p>
        </div>

        <SearchFilters categories={categories} filters={filters} sources={sources} />

        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-600">
            {results.totalDocs} {results.totalDocs === 1 ? 'result' : 'results'}
          </p>
        </div>

        {results.docs.length ? (
          <div className="grid gap-5 md:grid-cols-2">
            {results.docs.map((article) => (
              <ArticleCard article={article} key={article.id} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <h2 className="text-xl font-semibold text-slate-950">No stories found</h2>
            <p className="mt-2 text-sm text-slate-600">Try a broader keyword or remove one of the filters.</p>
          </div>
        )}
      </section>
    </PageShell>
  )
}
