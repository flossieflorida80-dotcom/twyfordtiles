'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight, CheckCircle, X } from 'lucide-react'
import { WhatsAppIcon } from '@/components/icons/whatsapp-icon'
import { useCart } from '@/lib/cart'
import { formatKES } from '@/lib/format'
import { formatSize } from '@/lib/products'
import { buildOrderMessage, whatsappLink, type OrderCustomer } from '@/lib/whatsapp'
import { PageHeader } from '@/components/shared/page-header'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'

export default function CheckoutPage() {
  const router = useRouter()
  const { lines, subtotal, itemCount, lineCount, hydrated, clear } = useCart()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccessPopup, setShowSuccessPopup] = useState(false)
  const [orderJustSubmitted, setOrderJustSubmitted] = useState(false)
  const [orderResult, setOrderResult] = useState<any>(null)
  const [formData, setFormData] = useState<OrderCustomer>({
    fullName: '',
    phone: '',
    email: '',
    location: '',
    instructions: '',
  })

  if (!hydrated) {
    return (
      <div className="container-page py-12">
        <PageHeader
          eyebrow="Checkout"
          title="Complete Your Order"
          breadcrumbs={[
            { name: 'Cart', href: '/cart' },
            { name: 'Checkout', href: '/checkout' },
          ]}
        />
        <p className="text-muted-foreground">Loading...</p>
      </div>
    )
  }

  // Only redirect to cart if cart is empty AND no order was just submitted
  if (lineCount === 0 && !orderJustSubmitted) {
    router.push('/cart')
    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    console.log('[CHECKOUT] Starting order submission')
    console.log('[CHECKOUT] Cart state:', { lineCount, itemCount, items: lines.length })

    // Validate required fields
    if (!formData.fullName.trim() || !formData.phone.trim() || !formData.location.trim()) {
      toast.error('Please fill in all required fields')
      setIsSubmitting(false)
      return
    }

    // Validate phone format
    const phoneRegex = /^\+?[0-9]{10,15}$/
    if (!phoneRegex.test(formData.phone.replace(/\s/g, ''))) {
      toast.error('Please enter a valid phone number')
      setIsSubmitting(false)
      return
    }

    // Validate email format if provided
    if (formData.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(formData.email)) {
        toast.error('Please enter a valid email address')
        setIsSubmitting(false)
        return
      }
    }

    // Validate cart has items
    if (lines.length === 0) {
      toast.error('Your cart is empty. Please add products before checkout.')
      setIsSubmitting(false)
      router.push('/cart')
      return
    }

    try {
      // Prepare order items
      const items = lines.map(line => ({
        productId: line.product.id,
        quantity: line.quantity,
      }))

      console.log('[CHECKOUT] Submitting order with items:', items)

      // Submit order to API
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: formData.fullName,
          phone: formData.phone,
          email: formData.email,
          deliveryLocation: formData.location,
          orderNotes: formData.instructions,
          items,
        }),
      })

      console.log('[CHECKOUT] API response status:', response.status)

      const result = await response.json()
      console.log('[CHECKOUT] API response:', result)

      if (!response.ok) {
        const errorMessage = result.error || result.details || 'Failed to submit order'
        console.error('[CHECKOUT] Order submission failed:', errorMessage)
        throw new Error(errorMessage)
      }

      console.log('[CHECKOUT] Order submitted successfully:', result.orderNumber)

      // Store order data in localStorage for confirmation page
      localStorage.setItem('lastOrder', JSON.stringify({
        orderNumber: result.orderNumber,
        invoiceNumber: result.invoiceNumber,
        orderData: result.orderData,
        invoicePdf: result.invoicePdf,
        emailStatus: result.emailStatus,
      }))

      console.log('[CHECKOUT] Order data saved to localStorage')

      // Clear cart AFTER successful order
      clear()
      console.log('[CHECKOUT] Cart cleared')

      // Mark that order was just submitted to prevent empty cart redirect
      setOrderJustSubmitted(true)

      // Show success popup
      setOrderResult(result)
      setShowSuccessPopup(true)
      setIsSubmitting(false)
    } catch (error: any) {
      console.error('[CHECKOUT] Order submission error:', error)
      const errorMessage = error.message || 'Failed to submit order. Please try again or contact us via WhatsApp.'
      toast.error(errorMessage)
      setIsSubmitting(false)
      // DO NOT clear cart on error
      // DO NOT redirect on error
    }
  }

  const handlePopupClose = () => {
    setShowSuccessPopup(false)
    // Redirect to order confirmation page after closing popup
    if (orderResult) {
      router.push(`/order-confirmation?orderNumber=${orderResult.orderNumber}&invoiceNumber=${orderResult.invoiceNumber}`)
    }
  }

  const handleInputChange = (field: keyof OrderCustomer, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleWhatsAppOrder = () => {
    // Validate required fields
    if (!formData.fullName.trim() || !formData.phone.trim() || !formData.location.trim()) {
      toast.error('Please fill in all required fields')
      return
    }

    // Generate WhatsApp message
    const message = buildOrderMessage(lines, formData)
    const whatsappUrl = whatsappLink(message)

    // Open WhatsApp
    window.open(whatsappUrl, '_blank')

    toast.success('Order prepared for WhatsApp', {
      description: 'Please press Send in WhatsApp to submit your order.',
      duration: 5000,
    })
  }

  return (
    <>
      <PageHeader
        eyebrow="Checkout"
        title="Complete Your Order"
        breadcrumbs={[
          { name: 'Cart', href: '/cart' },
          { name: 'Checkout', href: '/checkout' },
        ]}
      />

      <div className="container-page py-8 md:py-12">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Checkout Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="rounded-lg border bg-card p-6">
                <h2 className="font-display text-xl font-medium">Customer Information</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Please provide your details so we can confirm your order and arrange delivery.
                </p>

                <div className="mt-6 space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">
                      Full Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="fullName"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      placeholder="Enter your full name"
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">
                      Phone Number <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="e.g. 0712 345 678"
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address (Optional)</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="your@email.com"
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">
                      Delivery Location <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="location"
                      type="text"
                      required
                      value={formData.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                      placeholder="e.g. Westlands, Nairobi"
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="instructions">Additional Instructions (Optional)</Label>
                    <Textarea
                      id="instructions"
                      value={formData.instructions}
                      onChange={(e) => handleInputChange('instructions', e.target.value)}
                      placeholder="Any special requirements or questions..."
                      rows={3}
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-white transition-colors hover:bg-secondary shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  'Processing...'
                ) : (
                  <>
                    Place Order
                    <ArrowRight className="size-4" />
                  </>
                )}
              </button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">Or</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleWhatsAppOrder}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-primary/30 px-6 text-sm font-medium text-primary transition-colors hover:bg-primary/5"
              >
                <WhatsAppIcon className="size-4" />
                Order via WhatsApp
              </button>

              <p className="text-center text-sm text-muted-foreground">
                By placing an order, you agree to our terms and conditions. We will contact you to confirm delivery details.
              </p>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-lg border bg-card p-6">
                <h2 className="font-display text-xl font-medium">Order Summary</h2>

                <div className="mt-6 space-y-4">
                  {lines.map((line) => (
                    <div key={line.key} className="flex gap-3">
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium">{line.product.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {formatSize(line.product)} · {line.quantity} {line.quantity === 1 ? 'box' : 'boxes'}
                        </p>
                      </div>
                      <div className="text-right">
                        {line.lineTotal != null ? (
                          <p className="text-sm font-medium tabular-nums">
                            {formatKES(line.lineTotal)}
                          </p>
                        ) : (
                          <p className="text-xs italic text-muted-foreground">
                            Price on request
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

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
                  <div className="flex justify-between text-base font-medium border-t pt-3">
                    <span>Total</span>
                    <span className="tabular-nums">{formatKES(subtotal)}</span>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border bg-muted/60 p-6">
                <h3 className="font-display text-sm font-medium">What happens next?</h3>
                <ol className="mt-3 space-y-2 text-sm text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="font-medium text-foreground">1.</span>
                    Submit your order on WhatsApp
                  </li>
                  <li className="flex gap-2">
                    <span className="font-medium text-foreground">2.</span>
                    Our team confirms availability
                  </li>
                  <li className="flex gap-2">
                    <span className="font-medium text-foreground">3.</span>
                    We confirm delivery charges
                  </li>
                  <li className="flex gap-2">
                    <span className="font-medium text-foreground">4.</span>
                    Arrange payment and delivery
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Popup */}
      {showSuccessPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg bg-card p-6 shadow-xl">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="flex size-12 items-center justify-center rounded-full bg-green-100">
                  <CheckCircle className="size-6 text-green-600" />
                </div>
                <h3 className="font-display text-xl font-medium">ORDER RECEIVED SUCCESSFULLY!</h3>
              </div>
              <button
                onClick={handlePopupClose}
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Close"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="space-y-4">
              <p className="text-muted-foreground">
                Thank you for shopping with Twyford Tiles Kenya. Your order has been received successfully. Please check the email address you provided during checkout for your order invoice.
              </p>
              <p className="text-sm text-muted-foreground">
                Please also check your spam or junk folder if the invoice is not in your inbox.
              </p>

              {orderResult?.emailStatus && (
                <div className="rounded-md bg-muted/50 p-3 text-sm">
                  {orderResult.emailStatus.businessEmailSent ? (
                    <p className="text-green-700 dark:text-green-400">
                      ✓ Order notification sent to business
                    </p>
                  ) : (
                    <p className="text-amber-700 dark:text-amber-400">
                      ⚠ Email delivery delayed. Please contact us if you don't receive your invoice.
                    </p>
                  )}
                </div>
              )}

              <button
                onClick={handlePopupClose}
                className="w-full h-12 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-white transition-colors hover:bg-secondary"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
