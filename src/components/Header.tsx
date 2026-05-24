import Link from 'next/link'

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link aria-label="Newsdesk home" className="flex items-center gap-3" href="/">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
            N
          </span>
          <span className="text-xl font-semibold tracking-tight text-slate-950">Newsdesk</span>
        </Link>

        <form action="/search" className="ml-auto flex min-w-0 flex-1 justify-end">
          <label className="sr-only" htmlFor="site-search">
            Search news
          </label>
          <div className="flex w-full max-w-2xl items-center rounded-full border border-slate-200 bg-slate-100 px-4 py-2 transition focus-within:border-blue-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100">
            <span aria-hidden className="mr-2 text-slate-400">
              /
            </span>
            <input
              className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-500"
              id="site-search"
              name="keyword"
              placeholder="Search headlines, topics, and sources"
              type="search"
            />
          </div>
        </form>

        <Link
          className="hidden rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-200 hover:text-blue-700 sm:inline-flex"
          href="/admin"
        >
          Admin
        </Link>
      </div>
    </header>
  )
}
