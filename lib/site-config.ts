/**
 * Central business configuration.
 *
 * Every phone number, email and address used anywhere on the site comes from
 * this file. Values marked `null` were not published on the official Twyford
 * website and must be confirmed by the business before they are shown.
 */

const FALLBACK_WHATSAPP_NUMBER = '254786465811'

function normaliseWhatsAppNumber(value: string | undefined) {
  const digits = (value ?? '').replace(/\D/g, '')
  return digits.length >= 10 ? digits : FALLBACK_WHATSAPP_NUMBER
}

/** International format, digits only — no spaces or plus sign. */
export const WHATSAPP_NUMBER = normaliseWhatsAppNumber(
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
)

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://twyfordtilesltd.co.ke'
).replace(/\/$/, '')

export const siteConfig = {
  name: 'Twyford Tiles Kenya',
  shortName: 'Twyford Tiles',
  legalName: 'Twyford Tiles Ltd',
  description:
    'Porcelain and ceramic floor and wall tiles in Kenya. Browse sizes and box prices, add tiles to your cart and order directly on WhatsApp with nationwide delivery.',
  url: SITE_URL,
  contact: {
    /** Business contact */
    phoneDisplay: '+254 786 465 811',
    phoneDisplay2: '+254 135 370 940',
    phoneHref: 'tel:+254786465811',
    phoneHref2: 'tel:+254135370940',
    whatsappDisplay: '+254 786 465 811',
    email: 'twyfordtilesltd@gmail.com',
    /** Business location */
    postalAddress: 'Isinya, Kajiado County, Kenya',
    showroomAddress: 'Isinya, Kajiado County, Kenya',
    /** Google Maps - Isinya, Kajiado County, Kenya */
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Isinya%2C+Kajiado+County%2C+Kenya',
    googleMapsDirectionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Isinya%2C+Kajiado+County%2C+Kenya',
    googleMapsEmbedUrl: 'https://maps.google.com/maps?q=Isinya,+Kajiado+County,+Kenya&t=&z=13&ie=UTF8&iwloc=&output=embed',
  },
  hours: {
    /** Published on twyfordtilesltd.co.ke */
    display: 'Monday – Saturday, 8:00 am – 6:00 pm',
    schema: 'Mo-Sa 08:00-18:00',
  },
  delivery: {
    /** Published on twyfordtilesltd.co.ke */
    display: 'Delivery available across Kenya',
  },
  social: {
    /** Not published — add official profile URLs when available */
    facebook: null as string | null,
    instagram: null as string | null,
    tiktok: null as string | null,
  },
} as const

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const DEFAULT_WHATSAPP_GREETING =
  'Hello Twyford Tiles, I would like some help choosing tiles.'
