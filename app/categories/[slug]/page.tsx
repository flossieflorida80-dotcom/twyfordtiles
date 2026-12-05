import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ProductCard } from '@/components/product/product-card'
import { PageHeader } from '@/components/shared/page-header'
import { getCategory } from '@/lib/categories'
import { getProductsByCategory } from '@/lib/products'

export async function generateStaticParams() {
  const { categories } = await import('@/lib/categories')
  return categories.map((category) => ({ slug: category.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const category = getCategory(slug)
  if (!category) return {}

  return {
    title: category.name,
    description: category.seoDescription,
  }
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = getCategory(slug)

  if (!category) {
    notFound()
  }

  const products = getProductsByCategory(slug)

  return (
    <>
      <PageHeader
        eyebrow={category.shortName}
        title={category.name}
        description={category.description}
        breadcrumbs={[
          { name: 'Categories', href: '/categories' },
          { name: category.name, href: `/categories/${slug}` },
        ]}
      />

      <div className="container-page py-8 md:py-12">
        {products.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-lg text-muted-foreground">
              No tiles found in this category.
            </p>
            <Link
              href="/shop"
              className="mt-4 inline-block text-sm font-medium underline decoration-bronze underline-offset-4"
            >
              Browse all tiles
            </Link>
          </div>
        ) : (
          <>
            <p className="mb-6 text-sm text-muted-foreground">
              Showing {products.length} tile{products.length !== 1 ? 's' : ''}
            </p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </>
  )
}
