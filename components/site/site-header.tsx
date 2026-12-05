'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, Phone } from 'lucide-react'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { WhatsAppIcon } from '@/components/icons/whatsapp-icon'
import { Logo } from './logo'
import { CartLink } from './cart-link'
import { SearchDialog } from './search-dialog'
import { mainNav } from '@/lib/navigation'
import { siteConfig, whatsappLink, DEFAULT_WHATSAPP_GREETING } from '@/lib/site-config'
import { cn } from '@/lib/utils'

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur-md supports-[backdrop-filter]:bg-white/80 shadow-sm">
      <div className="container-page flex h-14 items-center justify-between gap-3 md:h-16 lg:h-20">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative rounded-md px-4 py-2 text-sm font-medium transition-colors hover:text-primary',
                      active ? 'text-primary' : 'text-foreground',
                    )}
                  >
                    {item.label}
                    {active && (
                      <span aria-hidden="true" className="absolute inset-x-4 -bottom-0.5 h-0.5 bg-primary" />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={siteConfig.contact.phoneHref}
            aria-label="Call us"
            className="hidden md:inline-flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary/20"
          >
            <Phone className="size-4" aria-hidden="true" />
          </a>
          <SearchDialog />
          <CartLink />
          <a
            href={whatsappLink(DEFAULT_WHATSAPP_GREETING)}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 hidden h-10 items-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-white transition-colors hover:bg-secondary md:inline-flex shadow-sm lg:h-11 lg:px-5"
          >
            <WhatsAppIcon className="size-4" />
            <span className="hidden lg:inline">Order on WhatsApp</span>
          </a>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className="inline-flex size-10 items-center justify-center rounded-full transition-colors hover:bg-muted lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-sm gap-0 bg-white p-0">
              <div className="flex h-14 items-center border-b px-5">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <Logo />
              </div>
              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-6">
                <ul className="flex flex-col">
                  {mainNav.map((item) => {
                    const active = isActive(pathname, item.href)
                    return (
                      <li key={item.href} className="border-b last:border-b-0">
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? 'page' : undefined}
                          className={cn(
                            'flex items-center justify-between py-4 font-display text-2xl',
                            active ? 'text-primary' : 'text-foreground/70',
                          )}
                        >
                          {item.label}
                          {active && <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />}
                        </Link>
                      </li>
                    )
                  })}
                  <li>
                    <Link
                      href="/request-quote"
                      onClick={() => setOpen(false)}
                      className="flex py-4 font-display text-2xl text-foreground/70"
                    >
                      Request a Quote
                    </Link>
                  </li>
                </ul>
              </nav>
              <div className="flex flex-col gap-3 border-t bg-muted px-5 py-6">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary/20"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  Call Us
                </a>
                <a
                  href={whatsappLink(DEFAULT_WHATSAPP_GREETING)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-whatsapp text-sm font-medium text-white"
                >
                  <WhatsAppIcon className="size-4" />
                  Chat on WhatsApp
                </a>
                <p className="text-center text-xs text-muted-foreground">{siteConfig.hours.display}</p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
