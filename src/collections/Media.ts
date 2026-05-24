import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    group: 'Content',
    useAsTitle: 'alt'
  },
  access: {
    read: () => true
  },
  upload: {
    staticDir: 'src/media',
    imageSizes: [
      {
        name: 'card',
        width: 640,
        height: 360,
        position: 'centre'
      },
      {
        name: 'hero',
        width: 1280,
        height: 720,
        position: 'centre'
      }
    ],
    mimeTypes: ['image/*']
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true
    },
    {
      name: 'caption',
      type: 'text'
    }
  ]
}
