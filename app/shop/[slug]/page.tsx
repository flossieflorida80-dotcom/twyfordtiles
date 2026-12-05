import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Truck, MessageCircle, ShieldCheck } from 'lucide-react'
import { Breadcrumbs, SectionHeading } from '@/components/shared/page-header'
import { ProductGallery } from '@/components/product/product-gallery'
import { PurchasePanel } from '@/components/product/purchase-panel'
import { ProductCard, ProductPrice } from '@/components/product/product-card'
import { ProductJsonLd } from '@/components/seo/json-ld'
import { getCategory } from '@/lib/categories'
import { formatArea, formatKES } from '@/lib/format'
import {
  products,
  getProductBySlug,
  getRelatedProducts,
  formatSize,
  formatSizeMm,
  pricePerSquareMetre,
  TO_BE_CONFIRMED,
} from '@/lib/products'
import { siteConfig } from '@/lib/site-config'

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({ params }: PageProps<'/shop/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) return {}
  const title = `${product.name} ${formatSize(product)}`
  const priceText = product.price != null ? ` ${formatKES(product.price)} per box.` : ' Price on request.'
  const description = `${product.look} ${product.material?.toLowerCase() ?? ''} tile, ${formatSize(product)}.${priceText} Order on WhatsApp with delivery across Kenya.`
  return {
    title,
    description,
    alternates: { canonical: `/shop/${product.slug}` },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url: `/shop/${product.slug}`,
      images: [{ url: product.images[0].src, alt: product.images[0].alt }],
    },
  }
}

export default async function ProductPage({ params }: PageProps<'/shop/[slug]'>) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) notFound()

  const related = getRelatedProducts(product)
  const perM2 = pricePerSquareMetre(product)
  const primaryCategory = getCategory(product.categories[0])

  const specs: { label: string; value: string }[] = [
    { label: 'Product code', value: product.sku ?? TO_BE_CONFIRMED },
    { label: 'Dimensions', value: `${formatSize(product)} (${formatSizeMm(product)})` },
    { label: 'Finish', value: product.finish ?? TO_BE_CONFIRMED },
    { label: 'Material', value: product.material ?? TO_BE_CONFIRMED },
    { label: 'Colour', value: product.colour },
    { label: 'Design', value: product.look },
    { label: 'Pieces per box', value: product.piecesPerBox != null ? `${product.piecesPerBox}` : TO_BE_CONFIRMED },
    {
      label: 'Coverage per box',
      value: product.coveragePerBoxM2 != null ? formatArea(product.coveragePerBoxM2) : TO_BE_CONFIRMED,
    },
    { label: 'Pictured in', value: product.pictured.join(', ') },
  ]

  return (
    <>
      <ProductJsonLd product={product} />
      <div className="container-page flex flex-col gap-8 py-8 md:py-12">
        <Breadcrumbs
          items={[
            { name: 'Shop', href: '/shop' },
            ...(primaryCategory ? [{ name: primaryCategory.name, href: `/categories/${primaryCategory.slug}` }] : []),
            { name: product.name, href: `/shop/${product.slug}` },
          ]}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <ProductGallery product={product} />
          </div>

          <div className="flex flex-col gap-8 lg:col-span-5">
            <div className="flex flex-col gap-4">
              <p className="eyebrow">
                {product.look} · {formatSize(product)}
              </p>
              <h1 className="font-display text-3xl leading-tight font-medium tracking-tight text-balance md:text-4xl">
                {product.name}
              </h1>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <ProductPrice product={product} className="text-2xl [&>span:first-child]:text-3xl" />
                {perM2 != null && (
                  <p className="text-sm text-muted-foreground">≈ {formatKES(perM2)} per m²</p>
                )}
              </div>
              <p className="leading-relaxed text-pretty text-muted-foreground">{product.description}</p>
            </div>

            <PurchasePanel product={product} />

            <ul className="flex flex-col gap-3 border-t pt-6 text-sm">
              <li className="flex items-center gap-3">
                <Truck className="size-4 text-bronze" aria-hidden="true" />
                {siteConfig.delivery.display}. Charges confirmed with your order.
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="size-4 text-bronze" aria-hidden="true" />
                Our team confirms availability before you pay.
              </li>
              <li className="flex items-center gap-3">
                <ShieldCheck className="size-4 text-bronze" aria-hidden="true" />
                No payment is taken on this website.
              </li>
            </ul>
          </div>
        </div>

        <section aria-labelledby="specs-heading" className="grid gap-8 border-t pt-12 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
            <p className="eyebrow">Specifications</p>
            <h2 id="specs-heading" className="font-display text-2xl font-medium md:text-3xl">
              Tile details
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Specifications marked &ldquo;{TO_BE_CONFIRMED}&rdquo; have not yet been published by Twyford. Ask our
              team on WhatsApp for the latest details.
            </p>
          </div>
          <dl className="grid overflow-hidden rounded-lg border border-border bg-white sm:grid-cols-2 lg:col-span-8">
            {specs.map((spec) => (
              <div key={spec.label} className="flex flex-col gap-1 border-b border-border bg-white px-5 py-4 sm:odd:border-r">
                <dt className="text-xs tracking-wide text-muted-foreground uppercase">{spec.label}</dt>
                <dd className={spec.value === TO_BE_CONFIRMED ? 'text-muted-foreground italic' : 'font-medium text-foreground'}>
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="flex flex-col gap-8 border-t pt-12">
            <div id="related-heading">
              <SectionHeading
                eyebrow="You may also like"
                title="Related tiles"
                action={
                  <Link href="/shop" className="text-sm font-medium underline decoration-bronze underline-offset-4">
                    View all tiles
                  </Link>
                }
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
