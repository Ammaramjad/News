import type { CollectionConfig } from 'payload'

import { ensureSlug } from '@/lib/slug'

export const Articles: CollectionConfig = {
  slug: 'articles',
  admin: {
    defaultColumns: ['title', 'source', 'category', 'publishedAt'],
    group: 'Content',
    useAsTitle: 'title'
  },
  access: {
    read: () => true
  },
  defaultSort: '-publishedAt',
  fields: [
    {
      name: 'title',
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
      name: 'summary',
      type: 'textarea',
      required: true
    },
    {
      name: 'content',
      type: 'textarea',
      required: true
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media'
    },
    {
      name: 'externalImageUrl',
      type: 'text',
      admin: {
        description: 'Optional image URL captured from imported feeds.'
      }
    },
    {
      name: 'source',
      type: 'relationship',
      relationTo: 'sources',
      required: true
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      required: true
    },
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'authors'
    },
    {
      name: 'tags',
      type: 'relationship',
      hasMany: true,
      relationTo: 'tags'
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        date: {
          pickerAppearance: 'dayAndTime'
        }
      },
      required: true
    },
    {
      name: 'externalUrl',
      type: 'text',
      label: 'External URL'
    },
    {
      name: 'views',
      type: 'number',
      admin: {
        position: 'sidebar',
        readOnly: true
      },
      defaultValue: 0,
      min: 0
    },
    {
      name: 'duplicateOf',
      type: 'relationship',
      admin: {
        description: 'Set by the RSS importer when a highly similar title already exists.',
        position: 'sidebar',
        readOnly: true
      },
      relationTo: 'articles'
    },
    {
      name: 'isFeatured',
      type: 'checkbox',
      admin: {
        position: 'sidebar'
      },
      defaultValue: false,
      label: 'Feature on homepage'
    }
  ],
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data && !data.slug && data.title) {
          data.slug = ensureSlug(data.title)
        }

        if (data && !data.publishedAt) {
          data.publishedAt = new Date().toISOString()
        }

        return data
      }
    ]
  }
}
