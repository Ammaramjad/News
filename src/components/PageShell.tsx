import type { ReactNode } from 'react'

import type { Category } from '@/lib/types'

import { Header } from './Header'
import { MobileCategories } from './MobileCategories'
import { Sidebar } from './Sidebar'

type PageShellProps = {
  categories: Category[]
  children: ReactNode
  rightRail?: ReactNode
}

export function PageShell({ categories, children, rightRail }: PageShellProps) {
  return (
    <>
      <Header />
      <main className="mx-auto flex max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <Sidebar categories={categories} />
        <div className="min-w-0 flex-1">
          <MobileCategories categories={categories} />
          {children}
        </div>
        {rightRail}
      </main>
    </>
  )
}
