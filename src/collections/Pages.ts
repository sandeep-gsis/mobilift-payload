import { EquipmentSection } from '@/blocks/EquipmentSection'
import { FeaturedProductsSection } from '@/blocks/FeaturedProductsSection'
import { GetStartedSection } from '@/blocks/GetStartedSection'
import { HeroCarousel } from '@/blocks/HeroCarousel'
import { IndustriesSection } from '@/blocks/IndustriesSection'
import { ServicesSection } from '@/blocks/ServicesSection'
import { TrustedClientsSection } from '@/blocks/TrustedClientsSection'
import type { CollectionConfig } from 'payload'

export const Pages: CollectionConfig = {
  slug: 'pages',

  admin: {
    useAsTitle: 'title',
  },

  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'content',
      type: 'richText',
    },
    {
      name: 'layout',
      type: 'blocks',
      blocks: [
        HeroCarousel,
        EquipmentSection,
        ServicesSection,
        IndustriesSection,
        FeaturedProductsSection,
        TrustedClientsSection,
        GetStartedSection,
      ],
    },
  ],
}
