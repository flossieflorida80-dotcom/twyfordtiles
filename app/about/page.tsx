import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Award, Shield, Truck, Users, Square } from 'lucide-react'
import { PageHeader } from '@/components/shared/page-header'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Twyford Tiles Kenya - your trusted supplier of premium porcelain and ceramic tiles.',
}

const values = [
  {
    icon: Shield,
    title: 'Quality First',
    description: 'We source only the finest porcelain tiles, ensuring durability, beauty and value for every project.',
  },
  {
    icon: Truck,
    title: 'Reliable Delivery',
    description: 'Our logistics network delivers tiles safely across Kenya, from Nairobi to every county.',
  },
  {
    icon: Users,
    title: 'Expert Support',
    description: 'Our experienced team helps you choose the right tiles and calculates quantities for your project.',
  },
  {
    icon: Award,
    title: 'Customer Satisfaction',
    description: 'We prioritize your needs with clear communication, honest pricing and attentive service.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Your Trusted Tile Partner in Kenya"
        breadcrumbs={[{ name: 'About', href: '/about' }]}
      />

      {/* Our Story Section */}
      <section className="bg-foreground text-background py-16 md:py-24">
        <div className="container-page">
          <div className="mx-auto max-w-4xl">
            {/* Section Label */}
            <p className="eyebrow text-yellow-400">OUR STORY</p>

            {/* Main Headline */}
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-balance md:text-5xl lg:text-6xl">
              <span className="text-white">TRUSTED TILES.</span>{' '}
              <span className="text-yellow-400">LOCAL SERVICE.</span>
            </h1>

            {/* Description */}
            <p className="mt-8 text-lg leading-relaxed text-white/90 md:text-xl">
              Twyford Tiles is your trusted supplier of premium quality tiles in Isinya, Kajiado County. We supply authentic Twyford tiles through Keda Ceramic, bringing world-class design and durability to your residential and commercial spaces. Our team is committed to serving contractors, developers, and homeowners across Kajiado and surrounding areas with quality products and reliable service.
            </p>

            {/* Trust Highlights */}
            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              <div className="flex items-center gap-4">
                <div className="flex size-8 items-center justify-center">
                  <Square className="size-6 text-red-500" fill="currentColor" />
                </div>
                <span className="text-base font-medium text-white/90">AUTHENTIC TWYFORD TILES</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex size-8 items-center justify-center">
                  <Square className="size-6 text-red-500" fill="currentColor" />
                </div>
                <span className="text-base font-medium text-white/90">KEDA CERAMIC SUPPLIER</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex size-8 items-center justify-center">
                  <Square className="size-6 text-red-500" fill="currentColor" />
                </div>
                <span className="text-base font-medium text-white/90">KENYA & EAST AFRICA DELIVERY</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container-page py-8 md:py-12">
        {/* Introduction */}
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <p className="text-lg leading-relaxed text-muted-foreground">
            Twyford Tiles Kenya is your premier destination for high-quality porcelain and ceramic floor and wall tiles. We bring international design standards to Kenyan homes and businesses, with a carefully curated collection of tiles that combine beauty, durability and practicality.
          </p>
        </div>

        {/* Image */}
        <div className="mt-12 overflow-hidden rounded-lg border">
          <Image
            src="/images/about-samples.jpg"
            alt="Tile samples showing variety of textures and colors"
            width={1200}
            height={600}
            className="w-full object-cover"
          />
        </div>

        {/* Our Values */}
        <section className="mt-16">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Our Values</p>
            <h2 className="mt-4 font-display text-3xl font-medium tracking-tight text-balance md:text-4xl">
              What sets us apart
            </h2>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="flex flex-col gap-3">
                <div className="flex size-12 items-center justify-center rounded-full bg-bronze/10">
                  <value.icon className="size-6 text-bronze" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-medium">{value.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Our Collection */}
        <section className="mt-16 border-t pt-16">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="eyebrow">Our Collection</p>
              <h2 className="mt-4 font-display text-3xl font-medium tracking-tight text-balance">
                Premium tiles for every space
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Our range includes marble-effect tiles with elegant veining, wood-effect planks that bring warmth to any room, stone-look tiles for natural textures, and classic plain tiles for timeless design. Available in sizes from compact 20 × 20 cm squares to impressive 90 × 180 cm slabs.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Every tile in our collection is selected for its quality, durability and aesthetic appeal. Whether you're renovating a bathroom, updating a kitchen, or tiling a commercial space, we have the perfect solution.
              </p>
              <Link
                href="/shop"
                className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-8 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
              >
                Browse Our Collection
              </Link>
            </div>
            <div className="grid gap-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border bg-muted">
                <Image
                  src="/images/tiles/600x600.jpg"
                  alt="Ivory marble-look floor tile"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="relative aspect-square overflow-hidden rounded-lg border bg-muted">
                  <Image
                    src="/images/tiles/400x400.jpg"
                    alt="Gold-vein marble tile"
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-square overflow-hidden rounded-lg border bg-muted">
                  <Image
                    src="/images/tiles/200x1200.jpg"
                    alt="Wood-effect plank tile"
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How We Work */}
        <section className="mt-16 border-t pt-16">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">How We Work</p>
            <h2 className="mt-4 font-display text-3xl font-medium tracking-tight text-balance">
              Simple ordering, reliable service
            </h2>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <div className="flex flex-col gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-foreground text-background font-display font-medium">
                1
              </div>
              <h3 className="font-display text-lg font-medium">Browse & Select</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Explore our collection online, filter by category or size, and add tiles to your cart.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-foreground text-background font-display font-medium">
                2
              </div>
              <h3 className="font-display text-lg font-medium">Order on WhatsApp</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Complete checkout and we'll prepare your order details for WhatsApp submission.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-foreground text-background font-display font-medium">
                3
              </div>
              <h3 className="font-display text-lg font-medium">Delivery & Support</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                We confirm availability, arrange delivery, and provide ongoing support.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mt-16 rounded-lg border bg-muted/60 p-8 text-center md:p-12">
          <h2 className="font-display text-2xl font-medium md:text-3xl">
            Ready to start your project?
          </h2>
          <p className="mt-4 text-muted-foreground">
            Browse our tiles or contact our team for personalized recommendations.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              href="/shop"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-8 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
            >
              Shop Tiles
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-foreground/20 px-8 text-sm font-medium transition-colors hover:border-foreground"
            >
              Contact Us
            </Link>
          </div>
        </section>
      </div>
    </>
  )
}
