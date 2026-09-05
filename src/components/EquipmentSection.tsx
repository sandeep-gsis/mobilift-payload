import Link from 'next/link'
import type { Category } from '@/payload-types'

type EquipmentSectionProps = {
  block: {
    heading: string
    description?: string | null
    category: number | Category
  }
}

export default function EquipmentSection({ block }: EquipmentSectionProps) {
  const category = typeof block.category === 'number' ? null : block.category

  if (!category) {
    return null
  }

  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
            {block.heading}
          </h2>

          {block.description && (
            <p className="mt-4 text-base leading-7 text-zinc-600">{block.description}</p>
          )}
        </div>

        {/* Equipment category */}
        <div className="mt-10">
          <Link
            href={`/rent?category=${category.slug}`}
            className="group block rounded-xl border border-zinc-200 p-6 transition hover:border-zinc-400"
          >
            <h3 className="text-xl font-semibold text-zinc-900">{category.name}</h3>

            <span className="mt-4 inline-block text-sm font-medium text-zinc-700 group-hover:text-black">
              View Equipment →
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
