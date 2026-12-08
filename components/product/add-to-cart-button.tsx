'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Check, ShoppingBag } from 'lucide-react'
import { toast } from 'sonner'
import { useCart } from '@/lib/cart'
import type { Product } from '@/lib/products'
import { cn } from '@/lib/utils'

export function AddToCartButton({
  product,
  quantity = 1,
  className,
  variant = 'solid',
}: {
  product: Product
  quantity?: number
  className?: string
  variant?: 'solid' | 'outline'
}) {
  const { add } = useCart()
  const router = useRouter()
  const [added, setAdded] = useState(false)

  function handleClick() {
    add(product.id, quantity, product.finish)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1600)
    toast.success('Product added to your cart successfully!', {
      description: `${quantity} ${quantity === 1 ? 'box' : 'boxes'} of ${product.name}${product.price == null ? ' · price on request' : ''}`,
      action: {
        label: 'View Cart',
        onClick: () => router.push('/cart'),
      },
    })
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        'inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-all duration-200 focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:outline-none shadow-sm',
        variant === 'solid'
          ? 'bg-primary text-white hover:bg-secondary hover:shadow-md'
          : 'border border-primary/30 bg-white text-primary hover:border-primary hover:bg-primary/5',
        className,
      )}
    >
      {added ? (
        <Check className="size-4" aria-hidden="true" />
      ) : (
        <ShoppingBag className="size-4" aria-hidden="true" />
      )}
      <span>{added ? 'Added' : 'Add to Cart'}</span>
      <span className="sr-only" aria-live="polite">
        {added ? `${product.name} added to cart` : ''}
      </span>
    </button>
  )
}
