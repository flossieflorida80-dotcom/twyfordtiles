import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Jost } from 'next/font/google'
import { AnnouncementBar } from '@/components/site/announcement-bar'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'
import { WhatsAppFloat } from '@/components/site/whatsapp-float'
import { FloatingCart } from '@/components/site/floating-cart'
import { LocalBusinessJsonLd } from '@/components/seo/json-ld'
import { Toaster } from '@/components/ui/sonner'
import { siteConfig } from '@/lib/site-config'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const jost = Jost({ subsets: ['latin'], variable: '--font-jost', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'Twyford Tiles Kenya | Porcelain & Ceramic Floor and Wall Tiles',
    template: '%s | Twyford Tiles Kenya',
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    'Twyford Tiles Kenya',
    'floor tiles in Kenya',
    'porcelain tiles in Nairobi',
    'ceramic tiles in Nairobi',
    'bathroom tiles Kenya',
    'kitchen tiles Kenya',
    'wall tiles Kenya',
    'marble effect tiles',
    'wood effect tiles',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    siteName: siteConfig.name,
    title: 'Twyford Tiles Kenya | Porcelain & Ceramic Tiles',
    description: siteConfig.description,
    images: [{ url: '/images/hero-living.jpg', width: 1376, height: 768, alt: 'Modern living room with large-format porcelain floor tiles' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Twyford Tiles Kenya',
    description: siteConfig.description,
    images: ['/images/hero-living.jpg'],
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#faf8f4',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-KE" className={`${inter.variable} ${jost.variable} bg-background`}>
      <body className="flex min-h-dvh flex-col overflow-x-hidden">
        <a
          href="#main"
          className="sr-only z-[60] rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <AnnouncementBar />
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <WhatsAppFloat />
        <FloatingCart />
        <Toaster position="top-center" richColors={false} />
        <LocalBusinessJsonLd />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
