import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Check, Shield, Truck, Zap, Phone } from 'lucide-react'
import { ProductCard } from '@/components/product/product-card'
import { SectionHeading } from '@/components/shared/page-header'
import { HeroSlideshow } from '@/components/home/hero-slideshow'
import { CustomerReviews } from '@/components/home/customer-reviews'
import { categories } from '@/lib/categories'
import { getFeaturedProducts } from '@/lib/products'
import { siteConfig, whatsappLink, DEFAULT_WHATSAPP_GREETING } from '@/lib/site-config'

const featuredProducts = getFeaturedProducts().slice(0, 4)

const roomCategories = [
  { slug: 'bathroom-tiles', name: 'Bathroom', image: '/images/tiles/200x300.jpg' },
  { slug: 'kitchen-tiles', name: 'Kitchen', image: '/images/tiles/600x1200.jpg' },
  { slug: 'floor-tiles', name: 'Living Room', image: '/images/tiles/600x600.jpg' },
  { slug: 'outdoor-tiles', name: 'Outdoor', image: '/images/tiles/300x1200.jpg' },
]

const benefits = [
  {
    icon: Truck,
    title: 'Nationwide Delivery',
    description: 'We deliver tiles across Kenya with reliable logistics and careful handling.',
  },
  {
    icon: Shield,
    title: 'Premium Quality',
    description: 'Durable porcelain tiles designed for beauty, longevity and easy maintenance.',
  },
  {
    icon: Zap,
    title: 'Easy Ordering',
    description: 'Browse, add to cart and order directly on WhatsApp — no complicated checkout.',
  },
  {
    icon: Check,
    title: 'Expert Support',
    description: 'Our team confirms availability, calculates quantities and answers your questions.',
  },
]

export default function Page() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary text-white">
        <HeroSlideshow />
        <div className="relative container-page flex min-h-[60vh] md:min-h-[70vh] items-center py-12 md:py-20">
          <div className="max-w-3xl space-y-6 md:space-y-8">
            <h1 className="font-display text-3xl font-medium tracking-tight text-balance md:text-5xl lg:text-6xl">
              Transform Your Space with Timeless Elegance.
            </h1>
            <p className="text-base leading-relaxed text-white/90 md:text-lg">
              Discover premium ceramic and porcelain tiles designed to bring beauty, durability and sophistication to every space.
            </p>
            <div className="flex flex-wrap gap-3 md:gap-4">
              <Link
                href="/shop"
                className="inline-flex h-11 md:h-12 items-center justify-center gap-2 rounded-full bg-white px-6 md:px-8 text-sm font-medium text-primary transition-colors hover:bg-white/90 shadow-lg"
              >
                Explore Our Collection
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/categories"
                className="inline-flex h-11 md:h-12 items-center justify-center gap-2 rounded-full border border-white/30 px-6 md:px-8 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10"
              >
                Shop Tiles
              </Link>
              <a
                href={siteConfig.contact.phoneHref}
                aria-label="Call us"
                className="inline-flex h-11 md:h-12 items-center justify-center gap-2 rounded-full border border-white/30 px-6 md:px-8 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <Phone className="size-4" aria-hidden="true" />
                {siteConfig.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="Browse by Category"
            title="Find the perfect tiles for your project"
            action={
              <Link
                href="/categories"
                className="text-sm font-medium text-primary hover:underline"
              >
                View all categories
              </Link>
            }
          />
          <div className="mt-8 grid gap-4 grid-cols-[repeat(2,minmax(0,1fr))] sm:grid-cols-[repeat(2,minmax(0,1fr))] lg:grid-cols-3">
            {categories.slice(0, 6).map((category) => (
              <Link
                key={category.slug}
                href={`/categories/${category.slug}`}
                className="group relative overflow-hidden rounded-xl border border-border bg-white transition-all duration-300 hover:shadow-lg min-w-0"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="font-display text-base md:text-xl font-medium text-white group-hover:underline leading-tight">
                      {category.name}
                    </h3>
                    <p className="mt-1 text-xs md:text-sm text-white/80 line-clamp-2 hidden sm:block">
                      {category.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="border-t border-border bg-muted/30 py-16 md:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Featured Collection"
            title="Popular tile designs"
            action={
              <Link
                href="/shop"
                className="text-sm font-medium text-primary hover:underline"
              >
                View all tiles
              </Link>
            }
          />
          <div className="mt-8 grid gap-4 grid-cols-[repeat(2,minmax(0,1fr))] sm:grid-cols-[repeat(2,minmax(0,1fr))] lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} priority />
            ))}
          </div>
        </div>
      </section>

      {/* Shop by Room */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="Shop by Room"
            title="Tiles for every space"
          />
          <div className="mt-8 grid gap-4 grid-cols-[repeat(2,minmax(0,1fr))] sm:grid-cols-[repeat(2,minmax(0,1fr))] lg:grid-cols-4">
            {roomCategories.map((room) => (
              <Link
                key={room.slug}
                href={`/categories/${room.slug}`}
                className="group relative overflow-hidden rounded-xl border border-border bg-white transition-all duration-300 hover:shadow-lg min-w-0"
              >
                <div className="relative aspect-square overflow-hidden bg-muted">
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="font-display text-base md:text-xl font-medium text-white leading-tight">
                      {room.name}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story with People Photos */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="space-y-6">
              <p className="eyebrow">Our Story</p>
              <h2 className="font-display text-3xl font-medium tracking-tight text-balance md:text-4xl">
                Premium Tiles, Exceptional Service
              </h2>
              <p className="text-lg leading-relaxed text-white/80">
                At Twyford Tiles Kenya, we believe that every space deserves the perfect foundation. Our team of experts is dedicated to helping you find the ideal tiles for your home or commercial project.
              </p>
              <p className="text-lg leading-relaxed text-white/80">
                With years of experience in the tile industry, we understand that quality matters. That's why we only stock premium porcelain and ceramic tiles that meet the highest standards of durability and aesthetics.
              </p>
              <Link
                href="/about"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-8 text-sm font-medium text-primary transition-colors hover:bg-white/90"
              >
                Learn More About Us
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid gap-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image
                  src="/people.jpeg"
                  alt="Twyford Tiles team"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="relative aspect-square overflow-hidden rounded-xl">
                  <Image
                    src="/people1.jpeg"
                    alt="Team members"
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-square overflow-hidden rounded-xl">
                  <Image
                    src="/peoples.jpeg"
                    alt="Customer service team"
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inspiration Gallery */}
      <section className="border-t border-border bg-muted/30 py-16 md:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Inspiration"
            title="Interior ideas for your project"
            action={
              <Link
                href="/inspiration"
                className="text-sm font-medium text-primary hover:underline"
              >
                View gallery
              </Link>
            }
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Link href="/inspiration" className="group relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src="/images/inspiration-bathroom.jpg"
                alt="Bathroom inspiration"
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="font-display text-lg font-medium text-white">Bathroom</p>
              </div>
            </Link>
            <Link href="/inspiration" className="group relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src="/images/inspiration-commercial.jpg"
                alt="Commercial space inspiration"
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="font-display text-lg font-medium text-white">Commercial</p>
              </div>
            </Link>
            <Link href="/inspiration" className="group relative aspect-[4/3] overflow-hidden rounded-xl md:col-span-2 lg:col-span-1">
              <Image
                src="/images/about-samples.jpg"
                alt="Tile samples and textures"
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="font-display text-lg font-medium text-white">Textures</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <CustomerReviews />

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Why Choose Twyford Tiles</p>
            <h2 className="mt-4 font-display text-3xl font-medium tracking-tight text-balance md:text-4xl">
              Quality tiles, reliable service
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              We combine premium porcelain tiles with exceptional customer service to make your tiling project seamless and successful.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="flex flex-col gap-3">
                <div className="flex size-12 items-center justify-center rounded-full bg-primary/10">
                  <benefit.icon className="size-6 text-primary" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-medium">{benefit.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-primary text-white py-16 md:py-24">
        <div className="container-page flex flex-col items-center gap-8 text-center">
          <div className="max-w-2xl space-y-4">
            <h2 className="font-display text-3xl font-medium tracking-tight text-balance md:text-4xl">
              Ready to start your project?
            </h2>
            <p className="text-lg text-white/90">
              Browse our collection, add tiles to your cart, and order directly on WhatsApp. Our team will confirm availability and delivery details.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/shop"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-8 text-sm font-medium text-primary transition-colors hover:bg-white/90 shadow-lg"
            >
              Shop Tiles
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a
              href={whatsappLink(DEFAULT_WHATSAPP_GREETING)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-8 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
