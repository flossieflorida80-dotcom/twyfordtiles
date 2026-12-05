'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'
import { useCart } from '@/lib/cart'
import { cn } from '@/lib/utils'

export function FloatingCart() {
  const { itemCount, hydrated } = useCart()
  const show = hydrated && itemCount > 0

  if (!show) return null

  return (
    <Link
      href="/cart"
      className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-medium text-white shadow-lg transition-all duration-300 hover:bg-secondary md:bottom-6 md:right-6"
      style={{ paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom, 0px))' }}
      aria-label={`View cart (${itemCount} items)`}
    >
      <ShoppingBag className="size-5" aria-hidden="true" />
      <span className="relative">
        {itemCount}
        <span className="sr-only"> items in cart</span>
      </span>
    </Link>
  )
}
