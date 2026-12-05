'use client'

import { useId, useState } from 'react'
import { Calculator } from 'lucide-react'
import { AddToCartButton } from './add-to-cart-button'
import { QuantityStepper } from './quantity-stepper'
import { WhatsAppIcon } from '@/components/icons/whatsapp-icon'
import { MAX_QUANTITY } from '@/lib/cart'
import { formatArea, formatKES } from '@/lib/format'
import type { Product } from '@/lib/products'
import { buildProductEnquiry, whatsappLink } from '@/lib/whatsapp'

export function PurchasePanel({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1)
  const [area, setArea] = useState('')
  const quantityId = useId()
  const areaId = useId()

  const areaValue = Number(area)
  const suggestedBoxes =
    product.coveragePerBoxM2 && areaValue > 0
      ? Math.min(MAX_QUANTITY, Math.ceil((areaValue * 1.1) / product.coveragePerBoxM2))
      : null

  const lineTotal = product.price != null ? product.price * quantity : null

  return (
    <div className="flex flex-col gap-6">
      {product.coveragePerBoxM2 != null && (
        <div className="flex flex-col gap-3 rounded-lg border bg-muted/60 p-4">
          <div className="flex items-center gap-2 text-sm font-medium">
            <Calculator className="size-4 text-bronze" aria-hidden="true" />
            <label htmlFor={areaId}>How many boxes do I need?</label>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex h-11 items-center rounded-full border bg-card pr-4 focus-within:ring-3 focus-within:ring-ring/40">
              <input
                id={areaId}
                type="number"
                inputMode="decimal"
                min={0}
                step="0.1"
                placeholder="Area"
                value={area}
                onChange={(event) => setArea(event.target.value)}
                className="h-full w-24 [appearance:textfield] rounded-l-full bg-transparent pl-4 text-sm outline-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              <span className="text-sm text-muted-foreground">m²</span>
            </div>
            {suggestedBoxes != null && (
              <button
                type="button"
                onClick={() => setQuantity(suggestedBoxes)}
                className="h-11 rounded-full border border-foreground/20 px-4 text-sm font-medium transition-colors hover:border-foreground"
              >
                Use {suggestedBoxes} {suggestedBoxes === 1 ? 'box' : 'boxes'}
              </button>
            )}
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Each box covers {formatArea(product.coveragePerBoxM2)}. Estimate includes 10% extra for cuts and
            breakages — our team will confirm before delivery.
          </p>
        </div>
      )}

      <div className="flex flex-col gap-2">
        <label htmlFor={quantityId} className="text-sm font-medium">
          Quantity <span className="font-normal text-muted-foreground">(boxes)</span>
        </label>
        <div className="flex flex-wrap items-center gap-4">
          <QuantityStepper id={quantityId} label="Number of boxes" value={quantity} onChange={setQuantity} />
          {lineTotal != null && (
            <p className="text-sm text-muted-foreground" aria-live="polite">
              Total: <span className="font-medium text-foreground tabular-nums">{formatKES(lineTotal)}</span>
              {product.coveragePerBoxM2 != null && <> · covers {formatArea(product.coveragePerBoxM2 * quantity)}</>}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <AddToCartButton product={product} quantity={quantity} className="h-12" />
        <a
          href={whatsappLink(buildProductEnquiry(product, quantity))}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-5 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          <WhatsAppIcon className="size-4" />
          Enquire on WhatsApp
        </a>
      </div>
      {product.price == null && (
        <p className="text-sm leading-relaxed text-muted-foreground">
          This size is priced on request. Add it to your cart and our team will quote it with your order, or ask
          on WhatsApp now.
        </p>
      )}
    </div>
  )
}
