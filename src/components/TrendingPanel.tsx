import { formatDistanceToNowStrict } from 'date-fns'
import Link from 'next/link'

import { isObjectRelation } from '@/lib/relations'
import type { Article, Source } from '@/lib/types'

type TrendingPanelProps = {
  articles: Article[]
}

export function TrendingPanel({ articles }: TrendingPanelProps) {
  return (
    <aside className="hidden w-80 shrink-0 xl:block">
      <section className="sticky top-24 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-950">Trending now</h2>
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">Live</span>
        </div>

        <ol className="mt-5 space-y-5">
          {articles.map((article, index) => {
            const source = isObjectRelation<Source>(article.source) ? article.source : null

            return (
              <li className="flex gap-3" key={article.id}>
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-500">
                  {index + 1}
                </span>
                <div>
                  <Link
                    className="line-clamp-2 text-sm font-semibold leading-5 text-slate-900 transition hover:text-blue-700"
                    href={`/articles/${article.slug}`}
                  >
                    {article.title}
                  </Link>
                  <p className="mt-1 text-xs text-slate-500">
                    {source?.name || 'Newsdesk'} ·{' '}
                    {formatDistanceToNowStrict(new Date(article.publishedAt), { addSuffix: true })}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      </section>
    </aside>
  )
}
