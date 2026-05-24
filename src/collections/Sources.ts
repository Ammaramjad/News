import type { CollectionConfig } from 'payload'

import { ensureSlug } from '@/lib/slug'

export const Sources: CollectionConfig = {
  slug: 'sources',
  admin: {
    group: 'Content',
    useAsTitle: 'name'
  },
  access: {
    read: () => true
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      unique: true
    },
    {
      name: 'slug',
      type: 'text',
      index: true,
      required: true,
      unique: true
    },
    {
      name: 'siteUrl',
      type: 'text',
      label: 'Website URL'
    },
    {
      name: 'rssUrl',
      type: 'text',
      label: 'RSS feed URL',
      admin: {
        description: 'Used by the importer to fetch fresh stories.'
      }
    },
    {
      name: 'logoUrl',
      type: 'text',
      label: 'Logo URL'
    },
    {
      name: 'description',
      type: 'textarea'
    }
  ],
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data && !data.slug && data.name) {
          data.slug = ensureSlug(data.name)
        }

        return data
      }
    ]
  }
}
