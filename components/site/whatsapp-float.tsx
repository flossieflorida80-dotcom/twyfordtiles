'use client'

import { usePathname } from 'next/navigation'
import { WhatsAppIcon } from '@/components/icons/whatsapp-icon'
import { whatsappLink, DEFAULT_WHATSAPP_GREETING } from '@/lib/site-config'

/** Hidden on pages that already have prominent WhatsApp checkout actions, so it never covers them. */
const HIDDEN_ON = ['/cart', '/request-quote']

export function WhatsAppFloat() {
  const pathname = usePathname()
  if (HIDDEN_ON.includes(pathname)) return null

  return (
    <a
      href={whatsappLink(DEFAULT_WHATSAPP_GREETING)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with our team on WhatsApp"
      className="group fixed left-4 bottom-4 z-30 flex items-center gap-3 focus-visible:outline-none sm:right-6 sm:bottom-6 sm:left-auto"
      style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 16px)' }}
    >
      <span
        role="tooltip"
        className="pointer-events-none hidden translate-x-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium whitespace-nowrap text-background opacity-0 shadow-lg transition-all group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block"
      >
        Chat with our team
      </span>
      <span className="inline-flex size-12 items-center justify-center rounded-full bg-whatsapp text-background shadow-lg shadow-foreground/15 transition-transform group-hover:scale-105 group-focus-visible:ring-4 group-focus-visible:ring-ring/50 sm:size-14">
        <WhatsAppIcon className="size-6 sm:size-7" />
      </span>
    </a>
  )
}
