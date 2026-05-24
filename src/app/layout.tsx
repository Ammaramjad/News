import type { Metadata } from 'next'

import './globals.css'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export const metadata: Metadata = {
  alternates: {
    canonical: siteUrl
  },
  description: 'A clean, modern news reader powered by Next.js and Payload CMS.',
  metadataBase: new URL(siteUrl),
  openGraph: {
    description: 'Top stories, trending topics, and searchable news from curated sources.',
    siteName: 'Newsdesk',
    title: 'Newsdesk',
    type: 'website',
    url: siteUrl
  },
  title: {
    default: 'Newsdesk',
    template: '%s | Newsdesk'
  }
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
