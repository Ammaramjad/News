import type { CollectionConfig } from 'payload'

import { ensureSlug } from '@/lib/slug'

export const Categories: CollectionConfig = {
  slug: 'categories',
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
      admin: {
        description: 'Generated from the name when left blank.'
      },
      index: true,
      required: true,
      unique: true
    },
    {
      name: 'description',
      type: 'textarea'
    },
    {
      name: 'color',
      type: 'text',
      defaultValue: '#2563eb',
      admin: {
        description: 'Hex color used for small UI accents.'
      }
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
