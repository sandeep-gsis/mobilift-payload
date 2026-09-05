import type { Block } from 'payload'

export const EquipmentSection: Block = {
  slug: 'equipmentSection',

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
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      required: true,
    },
  ],
}
