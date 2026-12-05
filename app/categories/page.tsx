import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { PageHeader } from '@/components/shared/page-header'
import { categories } from '@/lib/categories'
import { getProductsByCategory } from '@/lib/products'

export const metadata: Metadata = {
  title: 'Tile Categories',
  description: 'Browse tiles by category - floor tiles, wall tiles, bathroom tiles, kitchen tiles, and more.',
}

export default function CategoriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Categories"
        title="Browse by Category"
        description="Find the perfect tiles for your specific space and style preferences."
        breadcrumbs={[{ name: 'Categories', href: '/categories' }]}
      />

      <div className="container-page py-8 md:py-12">
        <div className="grid gap-4 grid-cols-[repeat(2,minmax(0,1fr))] sm:grid-cols-[repeat(2,minmax(0,1fr))] lg:grid-cols-3">
          {categories.map((category) => {
            const productCount = getProductsByCategory(category.slug).length
            return (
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
                    <p className="mt-2 text-xs text-white/60">
                      {productCount} tile{productCount !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </>
  )
}
