import type { Block } from 'payload'

export const ServicesSection: Block = {
  slug: 'servicesSection',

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
      name: 'services',
      type: 'relationship',
      relationTo: 'services',
      hasMany: true,
      required: true,
    },
  ],
}
