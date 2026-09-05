import type { Block } from 'payload'

export const TrustedClientsSection: Block = {
  slug: 'trustedClientsSection',

  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
      defaultValue: 'Trusted by Industry Leaders',
    },

    {
      name: 'clients',
      type: 'array',
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
        },

        {
          name: 'logo',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },

        {
          name: 'website',
          type: 'text',
        },
      ],
    },
  ],
}
