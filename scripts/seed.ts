import { getPayloadClient } from '../src/lib/payload'
import { ensureSlug } from '../src/lib/slug'

type FindResult<T> = {
  docs: T[]
}

type PayloadLike = {
  create: <T>(args: { collection: string; data: Record<string, unknown> }) => Promise<T>
  find: <T>(args: { collection: string; limit?: number; where?: Record<string, unknown> }) => Promise<FindResult<T>>
}

type Document = {
  id: number | string
  slug?: string
}

const upsertBySlug = async <T extends Document>(
  payload: PayloadLike,
  collection: string,
  slug: string,
  data: Record<string, unknown>
) => {
  const existing = await payload.find<T>({
    collection,
    limit: 1,
    where: {
      slug: {
        equals: slug
      }
    }
  })

  if (existing.docs[0]) {
    return existing.docs[0]
  }

  return payload.create<T>({
    collection,
    data: {
      ...data,
      slug
    }
  })
}

const seed = async () => {
  const payload = (await getPayloadClient()) as unknown as PayloadLike

  const existingUsers = await payload.find<{ id: number | string }>({
    collection: 'users',
    limit: 1,
    where: {
      email: {
        equals: 'admin@example.com'
      }
    }
  })

  if (!existingUsers.docs[0]) {
    await payload.create({
      collection: 'users',
      data: {
        email: 'admin@example.com',
        name: 'Admin Editor',
        password: 'password',
        role: 'admin'
      }
    })
  }

  const categories = await Promise.all(
    [
      ['world', 'World', '#2563eb'],
      ['business', 'Business', '#0891b2'],
      ['technology', 'Technology', '#7c3aed'],
      ['science', 'Science', '#16a34a'],
      ['sports', 'Sports', '#ea580c'],
      ['health', 'Health', '#db2777']
    ].map(([slug, name, color]) =>
      upsertBySlug(payload, 'categories', slug, {
        color,
        description: `${name} headlines and analysis.`,
        name
      })
    )
  )

  const [globalWire, techDaily, marketWatch] = await Promise.all([
    upsertBySlug(payload, 'sources', 'global-wire', {
      description: 'International breaking news and analysis.',
      name: 'Global Wire',
      rssUrl: 'https://feeds.bbci.co.uk/news/world/rss.xml',
      siteUrl: 'https://www.bbc.com/news/world'
    }),
    upsertBySlug(payload, 'sources', 'tech-daily', {
      description: 'Technology industry reporting and product coverage.',
      name: 'Tech Daily',
      rssUrl: 'https://www.theverge.com/rss/index.xml',
      siteUrl: 'https://www.theverge.com'
    }),
    upsertBySlug(payload, 'sources', 'market-watchers', {
      description: 'Markets, companies, and economic policy.',
      name: 'Market Watchers',
      rssUrl: 'https://feeds.a.dj.com/rss/RSSMarketsMain.xml',
      siteUrl: 'https://www.wsj.com/news/markets'
    })
  ])

  const [mira, jonah] = await Promise.all([
    upsertBySlug(payload, 'authors', 'mira-shah', {
      bio: 'Senior editor covering global policy and civic technology.',
      name: 'Mira Shah'
    }),
    upsertBySlug(payload, 'authors', 'jonah-lee', {
      bio: 'Reporter focused on business, science, and emerging platforms.',
      name: 'Jonah Lee'
    })
  ])

  const tags = await Promise.all(
    ['AI', 'Markets', 'Climate', 'Policy', 'Startups', 'Research'].map((name) =>
      upsertBySlug(payload, 'tags', ensureSlug(name), {
        name
      })
    )
  )

  const [world, business, technology, science, sports, health] = categories
  const now = Date.now()
  const articles = [
    {
      author: mira.id,
      category: world.id,
      content:
        'Leaders opened talks with a focus on energy security, migration, and regional trade.\n\nOfficials said the first round produced agreement on shared monitoring and a follow-up framework for humanitarian aid.',
      externalImageUrl: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
      source: globalWire.id,
      summary:
        'A new round of diplomatic meetings is focusing on energy security, humanitarian aid, and regional trade priorities.',
      tags: [tags[2].id, tags[3].id],
      title: 'Global leaders open summit with energy and trade on agenda',
      views: 128
    },
    {
      author: jonah.id,
      category: technology.id,
      content:
        'The platform introduces a newsroom workflow that routes drafts through automated checks and human review.\n\nPublishers are testing the system for summarization, translation, and topic clustering.',
      externalImageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
      source: techDaily.id,
      summary:
        'A publishing platform is adding AI-assisted editing tools while keeping final review in the hands of newsroom staff.',
      tags: [tags[0].id, tags[4].id],
      title: 'Newsrooms test AI editing tools for faster publishing workflows',
      views: 342
    },
    {
      author: jonah.id,
      category: business.id,
      content:
        'Investors moved into defensive sectors after new inflation data suggested rates could remain elevated.\n\nAnalysts said earnings guidance will drive the next phase of market direction.',
      externalImageUrl: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80',
      source: marketWatch.id,
      summary: 'Markets traded cautiously as investors assessed inflation data and upcoming earnings reports.',
      tags: [tags[1].id],
      title: 'Markets drift as investors weigh inflation and earnings outlook',
      views: 211
    },
    {
      author: mira.id,
      category: science.id,
      content:
        'Researchers published results from a sensor network that tracks urban heat at street level.\n\nThe team says the findings can help cities target cooling investments with more precision.',
      externalImageUrl: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=1200&q=80',
      source: globalWire.id,
      summary: 'A new sensor network is giving researchers a more detailed view of urban heat and climate risk.',
      tags: [tags[2].id, tags[5].id],
      title: 'Street-level climate sensors reveal new urban heat patterns',
      views: 96
    },
    {
      author: jonah.id,
      category: sports.id,
      content:
        'The club leaned on younger players during a busy stretch and found unexpected depth.\n\nCoaches say the rotation will remain flexible as the postseason race tightens.',
      externalImageUrl: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80',
      source: globalWire.id,
      summary: 'A late-season rotation change is giving a playoff contender fresh momentum.',
      tags: [],
      title: 'Youthful lineup gives contender new spark before playoffs',
      views: 74
    },
    {
      author: mira.id,
      category: health.id,
      content:
        'Clinics are combining walk-in appointments with mobile outreach to reach more patients.\n\nPublic health teams say trusted local partnerships are improving follow-up care.',
      externalImageUrl: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1200&q=80',
      source: globalWire.id,
      summary: 'Community clinics are expanding preventive care through mobile outreach and flexible scheduling.',
      tags: [tags[3].id],
      title: 'Community clinics expand preventive care access with mobile teams',
      views: 63
    }
  ]

  await Promise.all(
    articles.map((article, index) =>
      upsertBySlug(payload, 'articles', ensureSlug(article.title), {
        ...article,
        isFeatured: index === 0,
        publishedAt: new Date(now - index * 1000 * 60 * 60 * 5).toISOString()
      })
    )
  )

  console.log('Seed complete. Admin login: admin@example.com / password')
}

seed().catch((error) => {
  console.error(error)
  process.exit(1)
})
