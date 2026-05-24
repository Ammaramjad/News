import type { CollectionConfig } from 'payload'

import { ensureSlug } from '@/lib/slug'

export const Authors: CollectionConfig = {
  slug: 'authors',
  admin: {
    group: 'People',
    useAsTitle: 'name'
  },
  access: {
    read: () => true
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true
    },
    {
      name: 'slug',
      type: 'text',
      index: true,
      required: true,
      unique: true
    },
    {
      name: 'avatar',
      type: 'upload',
      relationTo: 'media'
    },
    {
      name: 'bio',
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
