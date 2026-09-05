import type { GlobalConfig } from 'payload'

export const Footer: GlobalConfig = {
  slug: 'footer',

  fields: [
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
    },

    {
      name: 'description',
      type: 'textarea',
    },

    {
      name: 'solutions',
      type: 'relationship',
      relationTo: 'services',
      hasMany: true,
    },

    {
      name: 'industries',
      type: 'relationship',
      relationTo: 'industries',
      hasMany: true,
    },

    {
      name: 'contact',
      type: 'group',
      fields: [
        {
          name: 'email',
          type: 'text',
        },

        {
          name: 'phone',
          type: 'text',
        },

        {
          name: 'address',
          type: 'textarea',
        },
      ],
    },

    {
      name: 'copyright',
      type: 'text',
    },
  ],
}
