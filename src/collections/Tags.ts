import type { CollectionConfig } from 'payload'

import { ensureSlug } from '@/lib/slug'

export const Tags: CollectionConfig = {
  slug: 'tags',
  admin: {
    group: 'Taxonomy',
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
