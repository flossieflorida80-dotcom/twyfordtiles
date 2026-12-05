import { siteConfig } from '@/lib/site-config'
import { formatSize, type Product } from '@/lib/products'

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}

export function LocalBusinessJsonLd() {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'HomeGoodsStore',
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        url: siteConfig.url,
        telephone: siteConfig.contact.phoneDisplay.replace(/\s/g, ''),
        email: siteConfig.contact.email,
        image: `${siteConfig.url}/images/hero-living.jpg`,
        openingHours: siteConfig.hours.schema,
        areaServed: { '@type': 'Country', name: 'Kenya' },
        priceRange: 'KES',
        ...(siteConfig.contact.showroomAddress
          ? { address: { '@type': 'PostalAddress', streetAddress: siteConfig.contact.showroomAddress, addressCountry: 'KE' } }
          : { address: { '@type': 'PostalAddress', addressCountry: 'KE' } }),
      }}
    />
  )
}

export function ProductJsonLd({ product }: { product: Product }) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: `${product.name} ${formatSize(product)}`,
        description: product.description,
        image: product.images.map((image) => `${siteConfig.url}${image.src}`),
        brand: { '@type': 'Brand', name: 'Twyford' },
        ...(product.sku ? { sku: product.sku } : {}),
        ...(product.material ? { material: product.material } : {}),
        color: product.colour,
        url: `${siteConfig.url}/shop/${product.slug}`,
        ...(product.price != null
          ? {
              offers: {
                '@type': 'Offer',
                priceCurrency: 'KES',
                price: product.price,
                url: `${siteConfig.url}/shop/${product.slug}`,
                seller: { '@type': 'Organization', name: siteConfig.name },
              },
            }
          : {}),
      }}
    />
  )
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; href: string }[] }) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.name,
          item: `${siteConfig.url}${item.href}`,
        })),
      }}
    />
  )
}
