'use client'

import { useCallback, useMemo, useSyncExternalStore } from 'react'
import { getProductById, type Product } from './products'

export const CART_STORAGE_KEY = 'twyford-cart-v1'
export const MAX_QUANTITY = 999

export type CartEntry = {
  /** Unique per product + configuration. */
  key: string
  productId: string
  finish: string | null
  quantity: number
}

export type CartLine = CartEntry & {
  product: Product
  lineTotal: number | null
}

type CartListener = () => void

const EMPTY: CartEntry[] = []
let entries: CartEntry[] = EMPTY
let loaded = false
const listeners = new Set<CartListener>()

export function cartKey(productId: string, finish: string | null) {
  return finish ? `${productId}::${finish.toLowerCase()}` : productId
}

function clampQuantity(value: number) {
  if (!Number.isFinite(value)) return 1
  return Math.min(MAX_QUANTITY, Math.max(1, Math.floor(value)))
}

function isCartEntry(value: unknown): value is CartEntry {
  if (!value || typeof value !== 'object') return false
  const v = value as Record<string, unknown>
  return (
    typeof v.key === 'string' &&
    typeof v.productId === 'string' &&
    typeof v.quantity === 'number' &&
    (v.finish === null || typeof v.finish === 'string')
  )
}

function load() {
  if (loaded || typeof window === 'undefined') return
  loaded = true
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    if (Array.isArray(parsed)) {
      entries = parsed
        .filter(isCartEntry)
        .filter((entry) => getProductById(entry.productId))
        .map((entry) => ({ ...entry, quantity: clampQuantity(entry.quantity) }))
    }
  } catch {
    entries = EMPTY
  }
}

function commit(next: CartEntry[]) {
  entries = next
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Storage may be unavailable (private mode / quota). The in-memory cart still works.
  }
  listeners.forEach((listener) => listener())
}

function subscribe(listener: CartListener) {
  load()
  listeners.add(listener)
  const onStorage = (event: StorageEvent) => {
    if (event.key !== CART_STORAGE_KEY) return
    loaded = false
    load()
    listeners.forEach((l) => l())
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

function getSnapshot() {
  load()
  return entries
}

function getServerSnapshot() {
  return EMPTY
}

export const cartActions = {
  add(productId: string, quantity = 1, finish: string | null = null) {
    load()
    const key = cartKey(productId, finish)
    const existing = entries.find((entry) => entry.key === key)
    if (existing) {
      commit(
        entries.map((entry) =>
          entry.key === key
            ? { ...entry, quantity: clampQuantity(entry.quantity + quantity) }
            : entry,
        ),
      )
    } else {
      commit([...entries, { key, productId, finish, quantity: clampQuantity(quantity) }])
    }
  },
  setQuantity(key: string, quantity: number) {
    load()
    commit(
      entries.map((entry) =>
        entry.key === key ? { ...entry, quantity: clampQuantity(quantity) } : entry,
      ),
    )
  },
  increment(key: string) {
    const entry = entries.find((e) => e.key === key)
    if (entry) cartActions.setQuantity(key, entry.quantity + 1)
  },
  decrement(key: string) {
    const entry = entries.find((e) => e.key === key)
    if (entry) cartActions.setQuantity(key, entry.quantity - 1)
  },
  remove(key: string) {
    load()
    commit(entries.filter((entry) => entry.key !== key))
  },
  clear() {
    commit(EMPTY)
  },
}

export function useCart() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )

  const lines = useMemo<CartLine[]>(
    () =>
      snapshot.flatMap((entry) => {
        const product = getProductById(entry.productId)
        if (!product) return []
        return [
          {
            ...entry,
            product,
            lineTotal: product.price != null ? product.price * entry.quantity : null,
          },
        ]
      }),
    [snapshot],
  )

  const totals = useMemo(() => {
    const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0)
    const subtotal = lines.reduce((sum, line) => sum + (line.lineTotal ?? 0), 0)
    const hasUnpriced = lines.some((line) => line.lineTotal == null)
    return { itemCount, subtotal, hasUnpriced, lineCount: lines.length }
  }, [lines])

  const add = useCallback(
    (productId: string, quantity?: number, finish?: string | null) =>
      cartActions.add(productId, quantity, finish ?? null),
    [],
  )

  return { lines, ...totals, hydrated, add, ...cartActions }
}
