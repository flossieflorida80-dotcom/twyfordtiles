'use client'

import { Minus, Plus } from 'lucide-react'
import { MAX_QUANTITY } from '@/lib/cart'
import { cn } from '@/lib/utils'

export function QuantityStepper({
  value,
  onChange,
  label,
  id,
  size = 'md',
}: {
  value: number
  onChange: (value: number) => void
  label: string
  id: string
  size?: 'sm' | 'md'
}) {
  const clamp = (next: number) => Math.min(MAX_QUANTITY, Math.max(1, Math.floor(next) || 1))
  const button = cn(
    'inline-flex items-center justify-center text-foreground transition-colors hover:bg-muted disabled:opacity-40 disabled:hover:bg-transparent',
    size === 'sm' ? 'size-9' : 'size-11',
  )

  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex w-fit items-center rounded-full border bg-card"
    >
      <button
        type="button"
        className={cn(button, 'rounded-l-full')}
        onClick={() => onChange(clamp(value - 1))}
        disabled={value <= 1}
        aria-label="Decrease quantity"
      >
        <Minus className="size-4" aria-hidden="true" />
      </button>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={1}
        max={MAX_QUANTITY}
        step={1}
        value={value}
        onChange={(event) => onChange(clamp(Number(event.target.value)))}
        className={cn(
          'w-12 [appearance:textfield] bg-transparent text-center text-sm font-medium tabular-nums outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none',
          size === 'sm' ? 'h-9' : 'h-11',
        )}
      />
      <button
        type="button"
        className={cn(button, 'rounded-r-full')}
        onClick={() => onChange(clamp(value + 1))}
        disabled={value >= MAX_QUANTITY}
        aria-label="Increase quantity"
      >
        <Plus className="size-4" aria-hidden="true" />
      </button>
    </div>
  )
}
