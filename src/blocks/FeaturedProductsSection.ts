import type { Block } from 'payload'

export const FeaturedProductsSection: Block = {
  slug: 'featuredProductsSection',

  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
      defaultValue: 'Featured Products',
    },
    {
      name: 'products',
      type: 'relationship',
      relationTo: 'products',
      hasMany: true,
      required: true,
    },
  ],
}
