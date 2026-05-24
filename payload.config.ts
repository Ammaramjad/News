import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { buildConfig } from 'payload'
import sharp from 'sharp'

import { Articles } from './src/collections/Articles'
import { Authors } from './src/collections/Authors'
import { Categories } from './src/collections/Categories'
import { Media } from './src/collections/Media'
import { Sources } from './src/collections/Sources'
import { Tags } from './src/collections/Tags'
import { Users } from './src/collections/Users'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    importMap: {
      baseDir: path.resolve(dirname)
    },
    user: Users.slug
  },
  collections: [Users, Media, Articles, Categories, Sources, Authors, Tags],
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || ''
    }
  }),
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || 'development-only-secret-change-me',
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts')
  }
})
