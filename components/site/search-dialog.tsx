'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useMemo, useState } from 'react'
import { Search, ArrowRight } from 'lucide-react'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { products, formatSize } from '@/lib/products'
import { searchProducts } from '@/lib/search'
import { formatKES } from '@/lib/format'

export function SearchDialog() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const router = useRouter()

  const results = useMemo(
    () => (query.trim() ? searchProducts(products, query).slice(0, 6) : []),
    [query],
  )

  function submit(event: React.FormEvent) {
    event.preventDefault()
    setOpen(false)
    router.push(query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : '/shop')
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        className="inline-flex size-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        aria-label="Search tiles"
      >
        <Search className="size-5" aria-hidden="true" />
      </DialogTrigger>
      <DialogContent className="top-[12%] translate-y-0 gap-0 p-0 sm:max-w-xl">
        <DialogTitle className="sr-only">Search tiles</DialogTitle>
        <form onSubmit={submit} role="search" className="flex items-center gap-3 border-b px-4">
          <Search className="size-5 text-muted-foreground" aria-hidden="true" />
          <label htmlFor="site-search" className="sr-only">
            Search by name, size, colour or room
          </label>
          <input
            id="site-search"
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name, size, colour or room"
            className="h-14 w-full bg-transparent pr-8 text-base outline-none placeholder:text-muted-foreground"
            autoComplete="off"
          />
        </form>
        <div className="max-h-[60vh] overflow-y-auto p-2">
          {query.trim() === '' ? (
            <p className="px-3 py-6 text-sm text-muted-foreground">
              Try &ldquo;60 × 60&rdquo;, &ldquo;marble&rdquo;, &ldquo;bathroom&rdquo; or &ldquo;wood&rdquo;.
            </p>
          ) : results.length === 0 ? (
            <p className="px-3 py-6 text-sm text-muted-foreground">
              No tiles match &ldquo;{query}&rdquo;. Try a different size or colour.
            </p>
          ) : (
            <ul className="flex flex-col">
              {results.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/shop/${product.slug}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-4 rounded-md p-2 transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:outline-none"
                  >
                    <Image
                      src={product.images[0].src}
                      alt=""
                      width={64}
                      height={48}
                      className="h-12 w-16 rounded-sm object-cover"
                    />
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate text-sm font-medium">{product.name}</span>
                      <span className="text-xs text-muted-foreground">{formatSize(product)}</span>
                    </span>
                    <span className="text-sm whitespace-nowrap">
                      {product.price != null ? formatKES(product.price) : 'On request'}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
        {query.trim() !== '' && (
          <button
            type="button"
            onClick={submit}
            className="flex items-center justify-between border-t px-5 py-3 text-sm font-medium transition-colors hover:bg-muted"
          >
            See all results in the shop
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        )}
      </DialogContent>
    </Dialog>
  )
}
