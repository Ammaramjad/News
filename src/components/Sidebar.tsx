import Link from 'next/link'

import type { Category } from '@/lib/types'

type SidebarProps = {
  categories: Category[]
}

export function Sidebar({ categories }: SidebarProps) {
  return (
    <aside className="hidden w-64 shrink-0 lg:block">
      <div className="sticky top-24 space-y-6">
        <nav aria-label="Primary news sections" className="rounded-3xl border border-slate-200 bg-white p-3 shadow-sm">
          <Link className="flex rounded-2xl px-4 py-3 text-sm font-semibold text-blue-700 hover:bg-blue-50" href="/">
            Top stories
          </Link>
          <Link className="flex rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50" href="/search?date=day">
            Latest
          </Link>
          <Link className="flex rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50" href="/search">
            Explore
          </Link>
          <Link className="flex rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50" href="/admin">
            Publisher admin
          </Link>
        </nav>

        <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="px-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Categories</h2>
          <div className="mt-3 space-y-1">
            {categories.map((category) => (
              <Link
                className="flex items-center gap-3 rounded-2xl px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-50 hover:text-slate-950"
                href={`/search?category=${category.slug}`}
                key={category.id}
              >
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: category.color || '#2563eb' }} />
                {category.name}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </aside>
  )
}
