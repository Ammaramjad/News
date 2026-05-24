import { formatDistanceToNowStrict } from 'date-fns'
import Link from 'next/link'

import { isObjectRelation } from '@/lib/relations'
import type { Article, Category, Source } from '@/lib/types'

import { ArticleImage } from './ArticleImage'

type ArticleCardProps = {
  article: Article
  featured?: boolean
}

export function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const source = isObjectRelation<Source>(article.source) ? article.source : null
  const category = isObjectRelation<Category>(article.category) ? article.category : null

  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link className={featured ? 'grid gap-0 md:grid-cols-[1.15fr_0.85fr]' : 'block'} href={`/articles/${article.slug}`}>
        <ArticleImage
          article={article}
          className={featured ? 'h-64 w-full md:h-full' : 'h-44 w-full'}
          priority={featured}
          size={featured ? 'hero' : 'card'}
        />
        <div className={featured ? 'flex flex-col justify-center p-6' : 'p-5'}>
          <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            {source ? <span>{source.name}</span> : null}
            {source && category ? <span aria-hidden>•</span> : null}
            {category ? (
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-700">{category.name}</span>
            ) : null}
            <span aria-hidden>•</span>
            <time dateTime={article.publishedAt}>
              {formatDistanceToNowStrict(new Date(article.publishedAt), { addSuffix: true })}
            </time>
          </div>

          <h2
            className={
              featured
                ? 'text-2xl font-semibold tracking-tight text-slate-950 transition group-hover:text-blue-700 sm:text-3xl'
                : 'line-clamp-2 text-lg font-semibold tracking-tight text-slate-950 transition group-hover:text-blue-700'
            }
          >
            {article.title}
          </h2>
          <p className={featured ? 'mt-4 text-base leading-7 text-slate-600' : 'line-clamp-3 mt-3 text-sm leading-6 text-slate-600'}>
            {article.summary}
          </p>
        </div>
      </Link>
    </article>
  )
}
