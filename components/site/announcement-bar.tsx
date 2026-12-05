import { Truck } from 'lucide-react'
import { siteConfig, whatsappLink, DEFAULT_WHATSAPP_GREETING } from '@/lib/site-config'

export function AnnouncementBar() {
  return (
    <div className="bg-primary text-white">
      <div className="container-page flex min-h-9 items-center justify-center gap-2 py-2 text-center text-xs sm:justify-between">
        <p className="flex items-center gap-2">
          <Truck className="size-3.5 text-bronze" aria-hidden="true" />
          <span>{siteConfig.delivery.display} · Order directly on WhatsApp</span>
        </p>
        <p className="hidden items-center gap-4 sm:flex">
          <span className="text-white/70">{siteConfig.hours.display}</span>
          <a
            href={whatsappLink(DEFAULT_WHATSAPP_GREETING)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline-offset-4 hover:underline"
          >
            {siteConfig.contact.whatsappDisplay}
          </a>
        </p>
      </div>
    </div>
  )
}
