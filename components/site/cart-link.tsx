'use client'

import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'
import { useCart } from '@/lib/cart'
import { cn } from '@/lib/utils'

export function CartLink() {
  const { itemCount, hydrated } = useCart()
  const count = hydrated ? itemCount : 0
  const label = count === 1 ? '1 box in cart' : `${count} boxes in cart`

  return (
    <Link
      href="/cart"
      className="relative inline-flex size-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:outline-none"
      aria-label={`Cart, ${label}`}
    >
      <ShoppingBag className="size-5" aria-hidden="true" />
      {count > 0 && (
        <span
          aria-hidden="true"
          className="absolute -top-1 -right-1 flex min-w-5 h-5 items-center justify-center rounded-full bg-primary px-1 text-[0.6875rem] leading-5 font-semibold text-white shadow-sm"
        >
          {count > 99 ? '99+' : count}
        </span>
      )}
    </Link>
  )
}
