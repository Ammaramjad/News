import type { ArticleSearchParams, Category, Source } from '@/lib/types'

type SearchFiltersProps = {
  categories: Category[]
  filters: ArticleSearchParams
  sources: Source[]
}

export function SearchFilters({ categories, filters, sources }: SearchFiltersProps) {
  return (
    <form className="grid gap-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_180px_180px_160px_auto]" method="GET">
      <label className="sr-only" htmlFor="keyword">
        Keyword
      </label>
      <input
        className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-300 focus:bg-white focus:ring-4 focus:ring-blue-100"
        defaultValue={filters.keyword}
        id="keyword"
        name="keyword"
        placeholder="Keyword"
        type="search"
      />

      <select
        className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-300 focus:bg-white focus:ring-4 focus:ring-blue-100"
        defaultValue={filters.category || ''}
        name="category"
      >
        <option value="">All categories</option>
        {categories.map((category) => (
          <option key={category.id} value={category.slug}>
            {category.name}
          </option>
        ))}
      </select>

      <select
        className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-300 focus:bg-white focus:ring-4 focus:ring-blue-100"
        defaultValue={filters.source || ''}
        name="source"
      >
        <option value="">All sources</option>
        {sources.map((source) => (
          <option key={source.id} value={source.slug}>
            {source.name}
          </option>
        ))}
      </select>

      <select
        className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-300 focus:bg-white focus:ring-4 focus:ring-blue-100"
        defaultValue={filters.date || 'any'}
        name="date"
      >
        <option value="any">Any time</option>
        <option value="day">Past day</option>
        <option value="week">Past week</option>
        <option value="month">Past month</option>
      </select>

      <button className="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700" type="submit">
        Search
      </button>
    </form>
  )
}
