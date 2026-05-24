import { NextResponse } from 'next/server'

import { getPayloadClient } from '@/lib/payload'
import { importRssFeeds } from '@/lib/rss-importer'

export const runtime = 'nodejs'

const isAuthorized = (request: Request) => {
  if (!process.env.CRON_SECRET) {
    return true
  }

  return request.headers.get('authorization') === `Bearer ${process.env.CRON_SECRET}`
}

export async function POST(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const payload = await getPayloadClient()
  const result = await importRssFeeds(payload)

  return NextResponse.json(result)
}
