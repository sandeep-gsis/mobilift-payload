import Image from 'next/image'
import Link from 'next/link'
import type { Header as HeaderType, Media, Page } from '@/payload-types'

type HeaderProps = {
  header: HeaderType
}

export default function Header({ header }: HeaderProps) {
  const logo = header.logo as Media | null | undefined

  return (
    <header className="absolute inset-x-0 top-0 z-50 text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-3">
          {logo?.url && (
            <Image
              src={logo.url}
              alt={logo.alt || 'Mobilift Engineering LLC'}
              width={50}
              height={50}
              className="h-12 w-auto"
            />
          )}

          <span className="text-lg font-semibold leading-tight">Mobilift Engineering LLC</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {header.navigation?.map((item, index) => {
            if (item.linkType === 'external' && item.url) {
              return (
                <a
                  key={item.id ?? index}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-gray-300 transition hover:text-black"
                >
                  {item.label}
                </a>
              )
            }

            const page = item.page as Page | null | undefined

            if (!page) {
              return null
            }

            const href = page.slug === 'home' ? '/' : `/${page.slug}`

            return (
              <Link
                key={item.id ?? index}
                href={href}
                className="text-sm font-medium text-gray-300 transition hover:text-black"
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Desktop CTA */}
        {header.cta?.page && (
          <Link
            href={
              (header.cta.page as Page).slug === 'home' ? '/' : `/${(header.cta.page as Page).slug}`
            }
            className="hidden rounded-md bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800 md:block"
          >
            {header.cta.text || 'Get a Quote'}
          </Link>
        )}

        {/* Mobile Menu Button */}
        <button type="button" aria-label="Open menu" className="flex flex-col gap-1.5 md:hidden">
          <span className="block h-0.5 w-6 bg-black" />
          <span className="block h-0.5 w-6 bg-black" />
          <span className="block h-0.5 w-6 bg-black" />
        </button>
      </div>
    </header>
  )
}
