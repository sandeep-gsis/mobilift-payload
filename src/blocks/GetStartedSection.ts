import type { Block } from 'payload'

export const GetStartedSection: Block = {
  slug: 'getStartedSection',

  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
      defaultValue: 'Ready to Get Started?',
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'buttonText',
      type: 'text',
      defaultValue: 'Get a Quote',
    },
    {
      name: 'buttonPage',
      type: 'relationship',
      relationTo: 'pages',
    },
  ],
}
