import { getPayloadClient } from '../src/lib/payload'
import { importRssFeeds } from '../src/lib/rss-importer'

const run = async () => {
  const payload = await getPayloadClient()
  const result = await importRssFeeds(payload)

  console.log(JSON.stringify(result, null, 2))
}

run().catch((error) => {
  console.error(error)
  process.exit(1)
})
