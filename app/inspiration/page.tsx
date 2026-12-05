import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { PageHeader } from '@/components/shared/page-header'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Inspiration Gallery',
  description: 'Get inspired by beautiful tile installations in bathrooms, kitchens, living rooms and commercial spaces.',
}

const inspirations = [
  {
    title: 'Modern Bathroom',
    description: 'Warm marble-look wall tiles create a serene bathroom retreat.',
    image: '/images/inspiration-bathroom.jpg',
    category: 'Bathroom',
  },
  {
    title: 'Commercial Lounge',
    description: 'Large-format marble slabs make a bold statement in this commercial space.',
    image: '/images/inspiration-commercial.jpg',
    category: 'Commercial',
  },
  {
    title: 'Living Room',
    description: 'Premium floor tiles flow seamlessly from living areas to outdoor terraces.',
    image: '/images/hero-living.jpg',
    category: 'Living Room',
  },
  {
    title: 'Tile Textures',
    description: 'Explore the variety of textures and finishes available in our collection.',
    image: '/images/about-samples.jpg',
    category: 'Samples',
  },
]

export default function InspirationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Inspiration"
        title="Interior Design Ideas"
        description="Discover how premium tiles can transform your spaces. Browse our gallery of bathrooms, kitchens, living rooms and commercial projects."
        breadcrumbs={[{ name: 'Inspiration', href: '/inspiration' }]}
      />

      <div className="container-page py-8 md:py-12">
        <div className="grid gap-6 md:grid-cols-2">
          {inspirations.map((item) => (
            <Link
              key={item.title}
              href="/shop"
              className="group relative overflow-hidden rounded-lg border bg-card transition-shadow hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-xs font-medium text-bronze uppercase tracking-wide">
                    {item.category}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-medium text-background group-hover:underline group-hover:decoration-bronze group-hover:underline-offset-4">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-background/80 line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 rounded-lg border bg-muted/60 p-8 text-center">
          <h2 className="font-display text-2xl font-medium">Need design advice?</h2>
          <p className="mt-2 text-muted-foreground">
            Our team can help you choose the right tiles for your project. Contact us on WhatsApp for personalized recommendations.
          </p>
          <a
            href="https://wa.me/254135370940?text=Hello%20Twyford%20Tiles,%20I%20would%20like%20some%20design%20advice."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-8 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </>
  )
}
