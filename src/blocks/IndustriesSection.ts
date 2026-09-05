import type { Block } from 'payload'

export const IndustriesSection: Block = {
  slug: 'industriesSection',

  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
    },

    {
      name: 'description',
      type: 'textarea',
    },

    {
      name: 'industries',
      type: 'relationship',
      relationTo: 'industries',
      hasMany: true,
      required: true,
    },
  ],
}
