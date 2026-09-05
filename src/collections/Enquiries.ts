import type { CollectionConfig } from 'payload'

export const Enquiries: CollectionConfig = {
  slug: 'enquiries',

  admin: {
    useAsTitle: 'name',
  },

  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },

    {
      name: 'email',
      type: 'email',
      required: true,
    },

    {
      name: 'phone',
      type: 'text',
      required: true,
    },

    {
      name: 'enquireType',
      type: 'select',
      required: true,
      options: [
        {
          label: 'General Enquiry',
          value: 'general',
        },
        {
          label: 'Rental',
          value: 'rental',
        },
        {
          label: 'Sale',
          value: 'sale',
        },
      ],
    },

    {
      name: 'product',
      type: 'relationship',
      relationTo: 'products',
    },

    {
      name: 'message',
      type: 'textarea',
      required: true,
    },

    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'new',
      options: [
        {
          label: 'New',
          value: 'new',
        },
        {
          label: 'In Progress',
          value: 'in-progress',
        },
        {
          label: 'Resolved',
          value: 'resolved',
        },
      ],
    },
  ],
}
