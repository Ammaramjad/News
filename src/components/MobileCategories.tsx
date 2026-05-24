import Link from 'next/link'

import type { Category } from '@/lib/types'

export function MobileCategories({ categories }: { categories: Category[] }) {
  return (
    <div className="scrollbar-hide -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:hidden">
      <Link className="shrink-0 rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white" href="/">
        Top stories
      </Link>
      {categories.map((category) => (
        <Link
          className="shrink-0 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700"
          href={`/search?category=${category.slug}`}
          key={category.id}
        >
          {category.name}
        </Link>
      ))}
    </div>
  )
}
