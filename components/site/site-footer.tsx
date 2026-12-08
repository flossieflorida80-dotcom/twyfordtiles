import Link from 'next/link'
import { Mail, Phone, Clock, Truck, MapPin } from 'lucide-react'
import { WhatsAppIcon } from '@/components/icons/whatsapp-icon'
import { Logo } from './logo'
import { categories } from '@/lib/categories'
import { legalNav } from '@/lib/navigation'
import { siteConfig, whatsappLink, DEFAULT_WHATSAPP_GREETING } from '@/lib/site-config'

const shopLinks = [
  { href: '/shop', label: 'All tiles' },
  { href: '/request-quote', label: 'Request a quote' },
  { href: '/cart', label: 'Your cart' },
  { href: '/inspiration', label: 'Inspiration' },
]

const companyLinks = [
  { href: '/about', label: 'About us' },
  { href: '/contact', label: 'Contact' },
  ...legalNav,
]

export function SiteFooter() {
  const year = new Date().getFullYear()
  const social = Object.entries(siteConfig.social).filter(([, url]) => Boolean(url)) as [string, string][]

  return (
    <footer className="mt-24 bg-primary text-white">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-4">
          <Logo inverted />
          <p className="max-w-sm text-sm leading-relaxed text-white/70">
            Porcelain floor and wall tiles for homes and commercial projects, with delivery across Kenya and
            ordering made simple on WhatsApp.
          </p>
          <a
            href={whatsappLink(DEFAULT_WHATSAPP_GREETING)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-fit items-center gap-2 rounded-full bg-whatsapp px-5 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            <WhatsAppIcon className="size-4" />
            Chat on WhatsApp
          </a>
        </div>

        <nav aria-label="Categories" className="lg:col-span-3">
          <h2 className="eyebrow mb-5">Categories</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm lg:grid-cols-1">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link href={`/categories/${category.slug}`} className="text-white/75 hover:text-white">
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid grid-cols-2 gap-8 lg:col-span-2 lg:grid-cols-1">
          <nav aria-label="Shop">
            <h2 className="eyebrow mb-5">Shop</h2>
            <ul className="flex flex-col gap-3 text-sm">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/75 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company">
            <h2 className="eyebrow mb-5">Company</h2>
            <ul className="flex flex-col gap-3 text-sm">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/75 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-5 lg:col-span-3">
          <h2 className="eyebrow">Get in touch</h2>
          <ul className="flex flex-col gap-4 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 size-4 text-bronze" aria-hidden="true" />
              <div className="flex flex-col">
                <a href={siteConfig.contact.phoneHref} className="text-white/85 hover:text-white">
                  {siteConfig.contact.phoneDisplay}
                </a>
                {siteConfig.contact.phoneDisplay2 && (
                  <a href={siteConfig.contact.phoneHref2} className="text-white/85 hover:text-white">
                    {siteConfig.contact.phoneDisplay2}
                  </a>
                )}
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 size-4 text-bronze" aria-hidden="true" />
              <a href={`mailto:${siteConfig.contact.email}`} className="break-all text-white/85 hover:text-white">
                {siteConfig.contact.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 size-4 text-bronze" aria-hidden="true" />
              <span className="text-white/85">{siteConfig.hours.display}</span>
            </li>
            <li className="flex items-start gap-3">
              <Truck className="mt-0.5 size-4 text-bronze" aria-hidden="true" />
              <span className="text-white/85">{siteConfig.delivery.display}</span>
            </li>
            {siteConfig.contact.googleMapsDirectionsUrl && (
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 text-bronze" aria-hidden="true" />
                <a
                  href={siteConfig.contact.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/85 hover:text-white"
                >
                  Get Directions
                </a>
              </li>
            )}
          </ul>
          {social.length > 0 && (
            <ul className="flex gap-4 text-sm">
              {social.map(([name, url]) => (
                <li key={name}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="capitalize text-white/75 hover:text-white">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <p>Prices shown in Kenya Shillings (KES). Delivery charges confirmed on order.</p>
        </div>
      </div>
    </footer>
  )
}
