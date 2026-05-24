import Link from 'next/link'

import { ArticleCard } from '@/components/ArticleCard'
import { PageShell } from '@/components/PageShell'
import { TrendingPanel } from '@/components/TrendingPanel'
import { getArticles, getCategories, getFeaturedArticles, getTrendingArticles } from '@/lib/news'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const [categories, latestArticles, featuredArticles, trendingArticles] = await Promise.all([
    getCategories(),
    getArticles(18),
    getFeaturedArticles(),
    getTrendingArticles(8)
  ])
  const leadArticle = featuredArticles[0] || latestArticles[0]
  const feedArticles = latestArticles.filter((article) => article.id !== leadArticle?.id)

  return (
    <PageShell categories={categories} rightRail={<TrendingPanel articles={trendingArticles} />}>
      <section className="mb-6 rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-slate-50 p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-700">Top stories</p>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Your briefing, refreshed</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              Curated headlines, searchable archives, trend scoring, and CMS-managed publishing in one clean news experience.
            </p>
          </div>
          <Link className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700" href="/search">
            Explore news
          </Link>
        </div>
      </section>

      {leadArticle ? (
        <div className="space-y-6">
          <ArticleCard article={leadArticle} featured />

          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-950">Latest headlines</h2>
              <Link className="text-sm font-medium text-blue-700 hover:text-blue-800" href="/search?date=day">
                See latest
              </Link>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {feedArticles.map((article) => (
                <ArticleCard article={article} key={article.id} />
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm xl:hidden">
            <h2 className="text-lg font-semibold text-slate-950">Trending now</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {trendingArticles.slice(0, 4).map((article, index) => (
                <Link className="rounded-2xl bg-slate-50 p-4 text-sm font-semibold text-slate-900" href={`/articles/${article.slug}`} key={article.id}>
                  <span className="mr-2 text-blue-700">{index + 1}.</span>
                  {article.title}
                </Link>
              ))}
            </div>
          </section>
        </div>
      ) : (
        <section className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <h2 className="text-2xl font-semibold text-slate-950">No articles yet</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600">
            Run <code className="rounded bg-slate-100 px-2 py-1">npm run seed</code> to create sample content, then use the
            Payload admin to manage stories and RSS sources.
          </p>
        </section>
      )}
    </PageShell>
  )
}
