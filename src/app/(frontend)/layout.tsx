import React from 'react'
import { getPayload } from 'payload'

import config from '@/payload.config'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

import './styles.css'

export const metadata = {
  description: 'Mobilift Engineering',
  title: 'Mobilift Engineering',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const payload = await getPayload({ config })

  const header = await payload.findGlobal({
    slug: 'header',
    depth: 2,
  })

  const footer = await payload.findGlobal({
    slug: 'footer',
    depth: 2,
  })

  return (
    <html lang="en">
      <body>
        <div className="flex min-h-screen flex-col">
          <Header header={header} />

          <main className="flex-1">{children}</main>

          <Footer footer={footer} />
        </div>
      </body>
    </html>
  )
}
