import Image from 'next/image'
import Link from 'next/link'
import type { Footer as FooterType, Industry, Media, Service } from '@/payload-types'

type FooterProps = {
  footer: FooterType
}

export default function Footer({ footer }: FooterProps) {
  const logo = footer.logo as Media | null | undefined

  return (
    <footer className=" text-white bg-linear-to-l from-[#283e5b] to-[#202e40]">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-2 lg:grid-cols-4">
        {/* Company */}
        <div>
          <Link href="/" className="flex items-center gap-3">
            {logo?.url && (
              <Image
                src={logo.url}
                alt={logo.alt || 'Mobilift Engineering LLC'}
                width={48}
                height={48}
                className="h-12 w-auto"
              />
            )}

            <span className="text-lg font-semibold leading-tight">Mobilift Engineering LLC</span>
          </Link>

          {footer.description && (
            <p className="mt-5 max-w-sm text-sm leading-6 text-zinc-400">{footer.description}</p>
          )}
        </div>

        {/* Solutions */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide">Solutions</h2>

          <ul className="mt-5 space-y-3">
            {footer.solutions?.map((item, index) => {
              if (typeof item === 'number') {
                return null
              }

              const service = item as Service

              return (
                <li key={service.id ?? index}>
                  <span className="text-sm text-zinc-400">{service.name}</span>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Industries */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide">Industries</h2>

          <ul className="mt-5 space-y-3">
            {footer.industries?.map((item, index) => {
              if (typeof item === 'number') {
                return null
              }

              const industry = item as Industry

              return (
                <li key={industry.id ?? index}>
                  <span className="text-sm text-zinc-400">{industry.name}</span>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide">Contact</h2>

          <div className="mt-5 space-y-3 text-sm text-zinc-400">
            {footer.contact?.email && (
              <p>
                <a href={`mailto:${footer.contact.email}`} className="transition hover:text-white">
                  {footer.contact.email}
                </a>
              </p>
            )}

            {footer.contact?.phone && (
              <p>
                <a href={`tel:${footer.contact.phone}`} className="transition hover:text-white">
                  {footer.contact.phone}
                </a>
              </p>
            )}

            {footer.contact?.address && (
              <p className="whitespace-pre-line leading-6">{footer.contact.address}</p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-zinc-800">
        <div className="mx-auto max-w-7xl px-6 py-5">
          <p className="text-sm text-zinc-500">{footer.copyright}</p>
        </div>
      </div>
    </footer>
  )
}
