'use client'

import { useRouter, useSearchParams } from 'next/navigation'

export function SortDropdown({ currentSort }: { currentSort?: string }) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const handleChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value === 'default') {
      params.delete('sort')
    } else {
      params.set('sort', value)
    }
    router.push(`/shop?${params.toString()}`)
  }

  return (
    <select
      value={currentSort || 'default'}
      onChange={(e) => handleChange(e.target.value)}
      className="h-10 rounded-full border border-border bg-white px-4 text-sm focus:ring-2 focus:ring-primary/50 focus:outline-none"
    >
      <option value="default">Featured</option>
      <option value="price-asc">Price: Low to High</option>
      <option value="price-desc">Price: High to Low</option>
      <option value="name">Name: A to Z</option>
    </select>
  )
}
