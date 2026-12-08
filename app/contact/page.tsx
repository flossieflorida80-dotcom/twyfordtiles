import type { Metadata } from 'next'
import Link from 'next/link'
import { Mail, Phone, Clock, Truck, MapPin } from 'lucide-react'
import { WhatsAppIcon } from '@/components/icons/whatsapp-icon'
import { PageHeader } from '@/components/shared/page-header'
import { siteConfig, whatsappLink, DEFAULT_WHATSAPP_GREETING } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Twyford Tiles Kenya. Call, email or chat with us on WhatsApp for tile inquiries and orders.',
}

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in Touch"
        breadcrumbs={[{ name: 'Contact', href: '/contact' }]}
      />

      <div className="container-page py-8 md:py-12">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-2xl font-medium">Contact Information</h2>
              <p className="mt-2 text-muted-foreground">
                Reach out to us for inquiries, orders, or design advice. Our team is here to help.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex size-12 items-center justify-center rounded-full bg-bronze/10 flex-shrink-0">
                  <Phone className="size-5 text-bronze" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-medium">Phone</h3>
                  <Link
                    href={siteConfig.contact.phoneHref}
                    className="mt-1 block text-muted-foreground hover:text-foreground"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </Link>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex size-12 items-center justify-center rounded-full bg-bronze/10 flex-shrink-0">
                  <Mail className="size-5 text-bronze" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-medium">Email</h3>
                  <Link
                    href={`mailto:${siteConfig.contact.email}`}
                    className="mt-1 block text-muted-foreground hover:text-foreground break-all"
                  >
                    {siteConfig.contact.email}
                  </Link>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex size-12 items-center justify-center rounded-full bg-bronze/10 flex-shrink-0">
                  <Clock className="size-5 text-bronze" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-medium">Business Hours</h3>
                  <p className="mt-1 text-muted-foreground">
                    {siteConfig.hours.display}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex size-12 items-center justify-center rounded-full bg-bronze/10 flex-shrink-0">
                  <Truck className="size-5 text-bronze" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-medium">Delivery</h3>
                  <p className="mt-1 text-muted-foreground">
                    {siteConfig.delivery.display}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-lg border bg-muted/60 p-6">
              <h3 className="font-display text-lg font-medium">Fastest Response</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                For the quickest response, chat with us on WhatsApp. Our team typically replies within minutes during business hours.
              </p>
              <a
                href={whatsappLink(DEFAULT_WHATSAPP_GREETING)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-6 text-sm font-medium text-background transition-opacity hover:opacity-90"
              >
                <WhatsAppIcon className="size-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Location Map */}
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-2xl font-medium">Our Location</h2>
              <p className="mt-2 text-muted-foreground">
                Visit our showroom or get directions to our location.
              </p>
            </div>

            {siteConfig.contact.googleMapsEmbedUrl ? (
              <div className="rounded-lg border overflow-hidden">
                <iframe
                  src={siteConfig.contact.googleMapsEmbedUrl}
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Twyford Tiles Kenya Location"
                />
              </div>
            ) : (
              <div className="rounded-lg border bg-muted/30 p-8 text-center">
                <MapPin className="mx-auto size-12 text-muted-foreground" />
                <p className="mt-4 text-muted-foreground">
                  Our showroom location will be displayed here soon.
                </p>
                {siteConfig.contact.googleMapsUrl && (
                  <a
                    href={siteConfig.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Get Directions
                  </a>
                )}
              </div>
            )}

            {siteConfig.contact.googleMapsUrl && (
              <a
                href={siteConfig.contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-primary/30 px-6 text-sm font-medium text-primary transition-colors hover:bg-primary/5"
              >
                <MapPin className="size-4" />
                Get Directions on Google Maps
              </a>
            )}
          </div>

          {/* Quick Actions */}
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-2xl font-medium">Quick Actions</h2>
              <p className="mt-2 text-muted-foreground">
                What would you like to do?
              </p>
            </div>

            <div className="space-y-4">
              <Link
                href="/shop"
                className="group flex items-center gap-4 rounded-lg border bg-card p-5 transition-shadow hover:shadow-md"
              >
                <div className="flex size-12 items-center justify-center rounded-full bg-bronze/10 group-hover:bg-bronze/20">
                  <Truck className="size-5 text-bronze" aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium">Browse Tiles</h3>
                  <p className="text-sm text-muted-foreground">
                    Explore our complete collection
                  </p>
                </div>
              </Link>

              <Link
                href="/request-quote"
                className="group flex items-center gap-4 rounded-lg border bg-card p-5 transition-shadow hover:shadow-md"
              >
                <div className="flex size-12 items-center justify-center rounded-full bg-bronze/10 group-hover:bg-bronze/20">
                  <Mail className="size-5 text-bronze" aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium">Request a Quote</h3>
                  <p className="text-sm text-muted-foreground">
                    Get pricing for your project
                  </p>
                </div>
              </Link>

              <Link
                href="/categories"
                className="group flex items-center gap-4 rounded-lg border bg-card p-5 transition-shadow hover:shadow-md"
              >
                <div className="flex size-12 items-center justify-center rounded-full bg-bronze/10 group-hover:bg-bronze/20">
                  <MapPin className="size-5 text-bronze" aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium">Browse by Category</h3>
                  <p className="text-sm text-muted-foreground">
                    Find tiles by room or style
                  </p>
                </div>
              </Link>

              <Link
                href="/inspiration"
                className="group flex items-center gap-4 rounded-lg border bg-card p-5 transition-shadow hover:shadow-md"
              >
                <div className="flex size-12 items-center justify-center rounded-full bg-bronze/10 group-hover:bg-bronze/20">
                  <Phone className="size-5 text-bronze" aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium">Get Design Advice</h3>
                  <p className="text-sm text-muted-foreground">
                    Browse our inspiration gallery
                  </p>
                </div>
              </Link>
            </div>

            <div className="rounded-lg border bg-foreground text-background p-6">
              <h3 className="font-display text-lg font-medium">Ordering Made Simple</h3>
              <p className="mt-2 text-sm text-background/80">
                Add tiles to your cart, complete checkout, and submit your order directly on WhatsApp. No complicated forms or payment gateways — just simple, reliable service.
              </p>
              <Link
                href="/shop"
                className="mt-4 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-background px-6 text-sm font-medium text-foreground transition-colors hover:bg-background/90"
              >
                Start Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
