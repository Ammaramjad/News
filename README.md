# Newsdesk

A clean Google News-style news application built with Next.js, TypeScript, Tailwind CSS, Payload CMS, PostgreSQL, and Node.js.

The UI uses a familiar news-reader structure: sticky top header, left navigation, central story feed, and a right-side trending rail. It does not use Google branding, logos, or proprietary assets.

## Features

- Modern responsive news layout with mobile category chips.
- Payload CMS admin panel at `/admin`.
- Payload collections: Articles, Categories, Sources, Authors, Tags, Users, plus Media uploads for article images.
- Article fields: title, slug, summary, content, image, external image URL, source, category, tags, published date, external URL, views, featured state, and duplicate reference.
- RSS importer for all configured Sources with `rssUrl`.
- Duplicate detection using token-based title similarity.
- Trending score based on views, recency, featured state, and optional category context.
- Search page with keyword, category, source, and date filters.
- Article detail pages with SEO metadata and OpenGraph tags.
- PostgreSQL adapter configuration for Payload.
- Idempotent seed data script.

## Folder structure

```txt
src/
  app/
    (payload)/              Payload admin, REST, and GraphQL routes
    api/import-rss/         RSS import endpoint
    articles/[slug]/        Article detail route
    search/                 Search and filters route
    page.tsx                Home feed
  collections/              Payload collection configs
  components/               News UI components
  lib/                      Payload, RSS, search, trend, and helper utilities
scripts/
  seed.ts                   Sample data seed script
  import-rss.ts             CLI RSS importer
payload.config.ts           Payload CMS and PostgreSQL configuration
docker-compose.yml          Local PostgreSQL service
```

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy environment variables:

   ```bash
   cp .env.example .env
   ```

3. Start PostgreSQL:

   ```bash
   docker compose up -d postgres
   ```

4. Seed sample data:

   ```bash
   npm run seed
   ```

   Default admin credentials:

   - Email: `admin@example.com`
   - Password: `password`

5. Start the app:

   ```bash
   npm run dev
   ```

6. Open:

   - Site: <http://localhost:3000>
   - Admin: <http://localhost:3000/admin>
   - REST API: <http://localhost:3000/api>
   - GraphQL: <http://localhost:3000/api/graphql>

## RSS importing

Add or edit sources in Payload with an RSS feed URL, then run:

```bash
npm run import:rss
```

You can also trigger the importer over HTTP:

```bash
curl -X POST http://localhost:3000/api/import-rss \
  -H "Authorization: Bearer $CRON_SECRET"
```

If `CRON_SECRET` is not set, the endpoint is open for local development.

## Useful commands

```bash
npm run dev              # Start Next.js
npm run build            # Production build
npm run start            # Start production server
npm run lint             # Run ESLint
npm run seed             # Seed sample data
npm run import:rss       # Import configured RSS feeds
npm run generate:types   # Generate Payload types
npm run generate:importmap
```

## PostgreSQL

Payload uses `@payloadcms/db-postgres` with `DATABASE_URI`:

```env
DATABASE_URI=postgres://postgres:postgres@localhost:5432/news
PAYLOAD_SECRET=replace-with-a-long-random-secret
NEXT_PUBLIC_SITE_URL=http://localhost:3000
CRON_SECRET=replace-with-an-import-secret
```

For production, use a managed PostgreSQL connection string and a strong `PAYLOAD_SECRET`.
