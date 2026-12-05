'use client'

import Image from 'next/image'
import { useState } from 'react'
import type { Product } from '@/lib/products'
import { cn } from '@/lib/utils'

type View = { key: string; src: string; alt: string; label: string; closeUp: boolean }

export function ProductGallery({ product }: { product: Product }) {
  const views: View[] = product.images.flatMap((image, index) => [
    { key: `${index}-room`, src: image.src, alt: image.alt, label: 'Room view', closeUp: false },
    {
      key: `${index}-close`,
      src: image.src,
      alt: `Close-up of the ${product.name} surface`,
      label: 'Close-up',
      closeUp: true,
    },
  ])
  const [active, setActive] = useState(0)
  const current = views[active]

  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-muted">
        <Image
          key={current.key}
          src={current.src}
          alt={current.alt}
          fill
          priority
          sizes="(min-width: 1024px) 55vw, 100vw"
          className={cn(
            'object-cover transition-transform duration-500',
            current.closeUp && 'origin-[50%_85%] scale-[2.2]',
          )}
        />
      </div>
      <div className="flex gap-3" role="group" aria-label="Product images">
        {views.map((view, index) => (
          <button
            key={view.key}
            type="button"
            onClick={() => setActive(index)}
            aria-pressed={index === active}
            aria-label={`Show ${view.label.toLowerCase()}`}
            className={cn(
              'relative aspect-square w-20 overflow-hidden rounded-md border-2 bg-muted transition-colors sm:w-24',
              index === active ? 'border-bronze' : 'border-transparent opacity-70 hover:opacity-100',
            )}
          >
            <Image
              src={view.src}
              alt=""
              fill
              sizes="96px"
              className={cn('object-cover', view.closeUp && 'origin-[50%_85%] scale-[2.2]')}
            />
          </button>
        ))}
      </div>
    </div>
  )
}
