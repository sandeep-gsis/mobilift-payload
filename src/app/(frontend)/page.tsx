import { getPayload } from 'payload'

import config from '@/payload.config'
import HeroCarousel from '@/components/HeroCarousel'
import EquipmentSection from '@/components/EquipmentSection'

export default async function HomePage() {
  const payload = await getPayload({ config })

  const result = await payload.find({
    collection: 'pages',
    where: {
      slug: {
        equals: 'home',
      },
    },
    depth: 2,
  })

  const homePage = result.docs[0]

  if (!homePage) {
    return <div>Home page not found.</div>
  }

  return (
    <>
      {homePage.layout?.map((block, index) => {
        if (block.blockType === 'heroCarousel') {
          return <HeroCarousel key={block.id ?? index} block={block} />
        }

        if (block.blockType === 'equipmentSection') {
          return <EquipmentSection key={block.id ?? index} block={block} />
        }

        return null
      })}
    </>
  )
}
