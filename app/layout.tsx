import { Suspense } from 'react'
import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import FloatingButtons from '@/components/FloatingButtons'
import AnalyticsTracker from '@/components/AnalyticsTracker'
import JsonLd from '@/components/JsonLd'
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  DEFAULT_TITLE,
  SITE_NAME,
  buildOgImageEntry,
  buildOrganizationSchema,
  buildWebsiteSchema,
  getMetadataBase,
  getVerifiedEnvOrigin,
  isPreviewDeployment,
} from '@/lib/seo'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-inter',
})

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-jakarta',
})

const metadataBase = getMetadataBase()
const verifiedOrigin = getVerifiedEnvOrigin()
const preview = isPreviewDeployment()
const defaultOgImage = buildOgImageEntry(
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  preview ? null : verifiedOrigin
)

export const metadata: Metadata = {
  ...(metadataBase ? { metadataBase } : {}),
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  robots: preview
    ? { index: false, follow: false }
    : { index: true, follow: true },
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    type: 'website',
    locale: 'en_IN',
    siteName: SITE_NAME,
    images: [defaultOgImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: defaultOgImage.url,
        alt: defaultOgImage.alt,
      },
    ],
  },
  icons: {
    icon: [
      {
        url: '/thenam-leaf-favicon.svg',
        type: 'image/svg+xml',
      },
      {
        url: '/icon-dark-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        url: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
    shortcut: '/favicon.ico',
    apple: [
      {
        url: '/apple-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark light',
  themeColor: '#050B14',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <JsonLd data={[buildOrganizationSchema(), buildWebsiteSchema()]} />
        <Suspense fallback={null}>
          <AnalyticsTracker />
        </Suspense>
        {children}
        <FloatingButtons />
        <Analytics />
      </body>
    </html>
  )
}
