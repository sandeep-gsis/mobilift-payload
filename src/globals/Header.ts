import type { GlobalConfig } from 'payload'

export const Header: GlobalConfig = {
  slug: 'header',

  fields: [
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
    },

    {
      name: 'navigation',
      type: 'array',
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },

        {
          name: 'linkType',
          type: 'select',
          defaultValue: 'internal',
          options: [
            {
              label: 'Internal Page',
              value: 'internal',
            },
            {
              label: 'External URL',
              value: 'external',
            },
          ],
        },

        {
          name: 'page',
          type: 'relationship',
          relationTo: 'pages',
          admin: {
            condition: (_: any, siblingData: { linkType?: 'internal' | 'external' }) =>
              siblingData?.linkType === 'internal',
          },
        },

        {
          name: 'url',
          type: 'text',
          admin: {
            condition: (_: any, siblingData: { linkType?: 'internal' | 'external' }) =>
              siblingData?.linkType === 'external',
          },
        },
      ],
    },

    {
      name: 'cta',
      type: 'group',
      fields: [
        {
          name: 'text',
          type: 'text',
          defaultValue: 'Get a Quote',
        },
        {
          name: 'page',
          type: 'relationship',
          relationTo: 'pages',
        },
      ],
    },
  ],
}
