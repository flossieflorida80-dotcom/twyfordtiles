'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCart } from '@/lib/cart'
import { formatKES, formatArea } from '@/lib/format'
import { formatSize, TO_BE_CONFIRMED } from '@/lib/products'
import { QuantityStepper } from '@/components/product/quantity-stepper'
import { PageHeader } from '@/components/shared/page-header'

export default function CartPage() {
  const { lines, subtotal, itemCount, lineCount, hydrated, setQuantity, remove, clear } = useCart()

  if (!hydrated) {
    return (
      <div className="container-page py-12">
        <PageHeader
          eyebrow="Shopping Cart"
          title="Your Cart"
          breadcrumbs={[{ name: 'Cart', href: '/cart' }]}
        />
        <p className="text-muted-foreground">Loading your cart...</p>
      </div>
    )
  }

  if (lineCount === 0) {
    return (
      <div className="container-page py-12">
        <PageHeader
          eyebrow="Shopping Cart"
          title="Your Cart"
          breadcrumbs={[{ name: 'Cart', href: '/cart' }]}
        />
        <div className="flex flex-col items-center gap-6 py-16 text-center">
          <div className="flex size-20 items-center justify-center rounded-full bg-muted">
            <ShoppingBag className="size-10 text-muted-foreground" aria-hidden="true" />
          </div>
          <div className="max-w-md space-y-2">
            <h2 className="font-display text-2xl font-medium">Your cart is empty</h2>
            <p className="text-muted-foreground">
              Browse our collection of premium tiles and add items to your cart.
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-8 text-sm font-medium text-white transition-colors hover:bg-secondary shadow-lg"
          >
            Browse Tiles
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <PageHeader
        eyebrow="Shopping Cart"
        title="Your Cart"
        breadcrumbs={[{ name: 'Cart', href: '/cart' }]}
      />

      <div className="container-page py-8 md:py-12">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Cart Items */}
          <div className="lg:col-span-8">
            <div className="space-y-4">
              {lines.map((line) => (
                <div
                  key={line.key}
                  className="flex gap-4 rounded-lg border bg-card p-4 md:gap-6 md:p-6"
                >
                  <Link
                    href={`/shop/${line.product.slug}`}
                    className="relative aspect-square w-24 flex-shrink-0 overflow-hidden rounded-md bg-muted md:w-32"
                  >
                    <Image
                      src={line.product.images[0].src}
                      alt={line.product.name}
                      fill
                      sizes="(min-width: 768px) 128px, 96px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col gap-3">
                    <div className="flex flex-col gap-1">
                      <Link
                        href={`/shop/${line.product.slug}`}
                        className="font-display text-lg font-semibold hover:text-primary transition-colors"
                      >
                        {line.product.name}
                      </Link>
                      <p className="text-sm text-muted-foreground">
                        {formatSize(line.product)}
                      </p>
                    </div>

                    <div className="mt-auto flex flex-wrap items-center gap-4 md:gap-6">
                      <QuantityStepper
                        id={`qty-${line.key}`}
                        label={`Quantity for ${line.product.name}`}
                        value={line.quantity}
                        onChange={(value) => setQuantity(line.key, value)}
                        size="sm"
                      />

                      <div className="ml-auto text-right">
                        {line.lineTotal != null ? (
                          <p className="font-display text-lg font-semibold tabular-nums text-primary">
                            {formatKES(line.lineTotal)}
                          </p>
                        ) : (
                          <p className="text-sm italic text-muted-foreground">
                            Price on request
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => remove(line.key)}
                        className="ml-2 inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                        aria-label={`Remove ${line.product.name} from cart`}
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {lineCount > 1 && (
              <button
                type="button"
                onClick={() => clear()}
                className="mt-6 text-sm text-muted-foreground underline decoration-foreground/20 underline-offset-4 hover:text-foreground hover:decoration-foreground"
              >
                Clear cart
              </button>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 rounded-lg border bg-card p-6">
              <h2 className="font-display text-xl font-medium">Order Summary</h2>

              <div className="mt-6 space-y-3 border-t pt-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {itemCount} item{itemCount !== 1 ? 's' : ''}
                  </span>
                  <span className="font-medium tabular-nums">{formatKES(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Delivery</span>
                  <span className="font-medium">To be confirmed</span>
                </div>
                <div className="flex justify-between text-base font-semibold border-t pt-3">
                  <span>Total</span>
                  <span className="tabular-nums text-primary">{formatKES(subtotal)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-white transition-colors hover:bg-secondary shadow-lg"
              >
                Proceed to Checkout
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>

              <Link
                href="/shop"
                className="mt-3 inline-flex w-full items-center justify-center text-sm text-muted-foreground underline decoration-foreground/20 underline-offset-4 hover:text-foreground"
              >
                Continue shopping
              </Link>

              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                Delivery charges will be confirmed by our team before payment. No payment is taken on this website.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
