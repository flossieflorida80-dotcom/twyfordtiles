import type { Metadata } from 'next'
import { Suspense } from 'react'
import { PageHeader } from '@/components/shared/page-header'
import { ProductCard } from '@/components/product/product-card'
import { SortDropdown } from '@/components/shop/sort-dropdown'
import { products } from '@/lib/products'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Shop All Tiles',
  description: 'Browse our complete collection of porcelain and ceramic floor and wall tiles. Filter by category, size and finish.',
}

async function ShopContent({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; sort?: string; q?: string }>
}) {
  const params = await searchParams
  const { category, sort, q } = params

  let filteredProducts = [...products]

  // Filter by category
  if (category) {
    filteredProducts = filteredProducts.filter((p) =>
      p.categories.includes(category as any)
    )
  }

  // Search query
  if (q) {
    const query = q.toLowerCase()
    filteredProducts = filteredProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.look.toLowerCase().includes(query) ||
        p.colour.toLowerCase().includes(query)
    )
  }

  // Sort
  if (sort === 'price-asc') {
    filteredProducts.sort((a, b) => (a.price ?? 0) - (b.price ?? 0))
  } else if (sort === 'price-desc') {
    filteredProducts.sort((a, b) => (b.price ?? 0) - (a.price ?? 0))
  } else if (sort === 'name') {
    filteredProducts.sort((a, b) => a.name.localeCompare(b.name))
  }

  return (
    <>
      <PageHeader
        eyebrow="Shop"
        title="All Tiles"
        description="Browse our complete collection of premium porcelain and ceramic tiles for floors and walls."
        breadcrumbs={[{ name: 'Shop', href: '/shop' }]}
      />

      <div className="container-page py-8 md:py-12">
        {/* Filters */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            <a
              href="/shop"
              className={`inline-flex h-10 items-center rounded-full px-4 text-sm font-medium transition-colors ${
                !category && !q
                  ? 'bg-primary text-white shadow-sm'
                  : 'border border-border bg-white text-foreground hover:border-primary hover:bg-primary/5'
              }`}
            >
              All Tiles
            </a>
            <a
              href="/shop?category=floor-tiles"
              className={`inline-flex h-10 items-center rounded-full px-4 text-sm font-medium transition-colors ${
                category === 'floor-tiles'
                  ? 'bg-primary text-white shadow-sm'
                  : 'border border-border bg-white text-foreground hover:border-primary hover:bg-primary/5'
              }`}
            >
              Floor Tiles
            </a>
            <a
              href="/shop?category=wall-tiles"
              className={`inline-flex h-10 items-center rounded-full px-4 text-sm font-medium transition-colors ${
                category === 'wall-tiles'
                  ? 'bg-primary text-white shadow-sm'
                  : 'border border-border bg-white text-foreground hover:border-primary hover:bg-primary/5'
              }`}
            >
              Wall Tiles
            </a>
            <a
              href="/shop?category=bathroom-tiles"
              className={`inline-flex h-10 items-center rounded-full px-4 text-sm font-medium transition-colors ${
                category === 'bathroom-tiles'
                  ? 'bg-primary text-white shadow-sm'
                  : 'border border-border bg-white text-foreground hover:border-primary hover:bg-primary/5'
              }`}
            >
              Bathroom
            </a>
            <a
              href="/shop?category=kitchen-tiles"
              className={`inline-flex h-10 items-center rounded-full px-4 text-sm font-medium transition-colors ${
                category === 'kitchen-tiles'
                  ? 'bg-primary text-white shadow-sm'
                  : 'border border-border bg-white text-foreground hover:border-primary hover:bg-primary/5'
              }`}
            >
              Kitchen
            </a>
            <a
              href="/shop?category=marble-effect-tiles"
              className={`inline-flex h-10 items-center rounded-full px-4 text-sm font-medium transition-colors ${
                category === 'marble-effect-tiles'
                  ? 'bg-primary text-white shadow-sm'
                  : 'border border-border bg-white text-foreground hover:border-primary hover:bg-primary/5'
              }`}
            >
              Marble Effect
            </a>
            <a
              href="/shop?category=wood-effect-tiles"
              className={`inline-flex h-10 items-center rounded-full px-4 text-sm font-medium transition-colors ${
                category === 'wood-effect-tiles'
                  ? 'bg-primary text-white shadow-sm'
                  : 'border border-border bg-white text-foreground hover:border-primary hover:bg-primary/5'
              }`}
            >
              Wood Effect
            </a>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="sort" className="text-sm text-muted-foreground">
              Sort by:
            </label>
            <SortDropdown currentSort={sort} />
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-lg text-muted-foreground">
              No tiles found matching your criteria.
            </p>
            <a
              href="/shop"
              className="mt-4 inline-block text-sm font-medium underline decoration-bronze underline-offset-4"
            >
              Clear filters
            </a>
          </div>
        ) : (
          <>
            <p className="mb-6 text-sm text-muted-foreground">
              Showing {filteredProducts.length} tile{filteredProducts.length !== 1 ? 's' : ''}
            </p>
            <div className="grid gap-4 grid-cols-[repeat(2,minmax(0,1fr))] sm:grid-cols-[repeat(2,minmax(0,1fr))] lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </>
  )
}

export default function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; sort?: string; q?: string }>
}) {
  return (
    <Suspense fallback={<div className="container-page py-12">Loading...</div>}>
      <ShopContent searchParams={searchParams} />
    </Suspense>
  )
}
