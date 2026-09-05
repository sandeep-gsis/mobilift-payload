import Image from 'next/image'
import Link from 'next/link'
import type { Media, Page } from '@/payload-types'

type HeroCarouselProps = {
  block: {
    slides: {
      heading: string
      description?: string | null
      image: number | Media
      button?: {
        text?: string | null
        linkType?: 'internal' | 'external' | null
        page?: number | Page | null
        url?: string | null
      }
    }[]
  }
}

export default function HeroCarousel({ block }: HeroCarouselProps) {
  const slide = block.slides?.[0]

  if (!slide) {
    return null
  }

  const image = typeof slide.image === 'number' ? null : slide.image

  return (
    <section className="relative min-h-[650px]">
      {/* Background Image */}
      {image?.url && (
        <Image src={image.url} alt={image.alt || ''} fill priority className="object-cover" />
      )}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[650px] max-w-7xl items-center px-6 pt-24">
        <div className="max-w-2xl text-white">
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">{slide.heading}</h1>

          {slide.description && (
            <p className="mt-6 text-lg leading-8 text-white/90 md:text-xl">{slide.description}</p>
          )}

          {slide.button?.text && (
            <div className="mt-8">
              {slide.button.linkType === 'external' && slide.button.url ? (
                <a
                  href={slide.button.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-md bg-white px-6 py-3 font-medium text-black transition hover:bg-white/90"
                >
                  {slide.button.text}
                </a>
              ) : slide.button.page && typeof slide.button.page !== 'number' ? (
                <Link
                  href={slide.button.page.slug === 'home' ? '/' : `/${slide.button.page.slug}`}
                  className="inline-block rounded-md bg-white px-6 py-3 font-medium text-black transition hover:bg-white/90"
                >
                  {slide.button.text}
                </Link>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
