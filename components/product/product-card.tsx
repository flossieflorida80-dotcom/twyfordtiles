import Image from 'next/image'
import Link from 'next/link'
import { AddToCartButton } from './add-to-cart-button'
import { formatKES, formatArea } from '@/lib/format'
import { formatSize, TO_BE_CONFIRMED, type Product } from '@/lib/products'
import { cn } from '@/lib/utils'

export function ProductPrice({ product, className }: { product: Product; className?: string }) {
  if (product.price == null) {
    return (
      <p className={className}>
        <span className="font-display text-base font-semibold text-primary @[15rem]:text-lg">Price on request</span>
      </p>
    )
  }
  return (
    <p className={className}>
      <span className="font-display text-base font-semibold tabular-nums text-primary @[15rem]:text-lg">{formatKES(product.price)}</span>
      <span className="text-sm text-muted-foreground ml-1">/ {product.priceUnit === 'm2' ? 'm²' : 'box'}</span>
    </p>
  )
}

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const href = `/shop/${product.slug}`
  return (
    <article className="group @container flex flex-col overflow-hidden rounded-xl border border-border bg-white transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 min-w-0">
      <Link href={href} className="relative block aspect-[4/3] overflow-hidden bg-muted" tabIndex={-1} aria-hidden="true">
        <Image
          src={product.images[0].src}
          alt=""
          fill
          priority={priority}
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading={priority ? undefined : "lazy"}
        />
        <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1.5 font-display text-xs font-medium tracking-wide text-foreground shadow-sm backdrop-blur-sm @[15rem]:top-4 @[15rem]:left-4 @[15rem]:px-4">
          {formatSize(product)}
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-4 @[15rem]:gap-4 @[15rem]:p-5">
        <div className="flex flex-col gap-1.5">
          <p className="text-xs tracking-wide text-muted-foreground uppercase font-medium">{product.look}</p>
          <h3 className="font-display text-base leading-snug font-semibold text-foreground @[15rem]:text-lg">
            <Link href={href} className="hover:text-primary transition-colors">
              {product.name}
            </Link>
          </h3>
        </div>

        <dl className="grid grid-cols-1 gap-x-4 gap-y-2 text-xs @[15rem]:grid-cols-2">
          <div className="flex flex-col gap-0.5">
            <dt className="text-muted-foreground">Finish</dt>
            <dd className={cn(product.finish == null && 'text-muted-foreground italic')}>
              {product.finish ?? TO_BE_CONFIRMED}
            </dd>
          </div>
          <div className="flex flex-col gap-0.5">
            <dt className="text-muted-foreground">Per box</dt>
            <dd className={cn(product.piecesPerBox == null && 'text-muted-foreground italic')}>
              {product.piecesPerBox != null && product.coveragePerBoxM2 != null
                ? `${product.piecesPerBox} pcs · ${formatArea(product.coveragePerBoxM2)}`
                : TO_BE_CONFIRMED}
            </dd>
          </div>
        </dl>

        <div className="mt-auto flex flex-col gap-3 border-t border-border pt-4 @[15rem]:gap-4 @[15rem]:pt-5">
          <ProductPrice product={product} />
          <div className="grid grid-cols-1 gap-2 @[15rem]:grid-cols-2">
            <Link
              href={href}
              className="inline-flex h-11 items-center justify-center rounded-full border border-primary/30 px-3 text-sm font-medium text-primary transition-all hover:border-primary hover:bg-primary/5"
            >
              View details
              <span className="sr-only"> for {product.name}</span>
            </Link>
            <AddToCartButton product={product} className="px-3" />
          </div>
        </div>
      </div>
    </article>
  )
}
