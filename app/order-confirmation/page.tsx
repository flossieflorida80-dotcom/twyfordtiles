'use client'

import { Suspense, useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { ArrowRight, Download, ShoppingBag, CheckCircle } from 'lucide-react'
import { jsPDF } from 'jspdf'

function OrderConfirmationContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [orderNumber, setOrderNumber] = useState<string>('')
  const [invoiceNumber, setInvoiceNumber] = useState<string>('')

  useEffect(() => {
    const orderNum = searchParams.get('orderNumber')
    const invoiceNum = searchParams.get('invoiceNumber')

    if (!orderNum || !invoiceNum) {
      router.push('/')
      return
    }

    setOrderNumber(orderNum)
    setInvoiceNumber(invoiceNum)
  }, [searchParams, router])

  const handleDownloadInvoice = () => {
    // Generate a simple invoice PDF
    const doc = new jsPDF()
    const pageWidth = doc.internal.pageSize.getWidth()
    const margin = 20
    let y = margin

    // Add title
    doc.setFontSize(24)
    doc.setTextColor(18, 59, 99)
    doc.text('Twyford Tiles Kenya', margin, y)
    y += 10

    // Add invoice number and date
    doc.setFontSize(12)
    doc.setTextColor(100, 100, 100)
    doc.text(`Invoice: ${invoiceNumber}`, margin, y)
    y += 7
    doc.text(`Order: ${orderNumber}`, margin, y)
    y += 7
    doc.text(`Date: ${new Date().toLocaleDateString()}`, margin, y)
    y += 20

    // Add success message
    doc.setFontSize(16)
    doc.setTextColor(0, 0, 0)
    doc.text('Order Confirmed', margin, y)
    y += 10
    doc.setFontSize(12)
    doc.setTextColor(100, 100, 100)
    doc.text('Thank you for your order. We will contact you shortly to confirm delivery details.', margin, y)
    y += 20

    // Add footer
    doc.setFontSize(10)
    doc.setTextColor(100, 100, 100)
    doc.text('Twyford Tiles Kenya', margin, y)
    y += 7
    doc.text('Phone: +254 135 370 940', margin, y)
    y += 7
    doc.text('Email: twyfordtilesltd@gmail.com', margin, y)

    // Save PDF
    doc.save(`Invoice-${invoiceNumber}.pdf`)
  }

  if (!orderNumber || !invoiceNumber) {
    return (
      <div className="container-page py-12">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    )
  }

  return (
    <div className="container-page py-12 md:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mb-8 flex justify-center">
          <div className="flex size-20 items-center justify-center rounded-full bg-green-100">
            <CheckCircle className="size-10 text-green-600" />
          </div>
        </div>

        <h1 className="font-display text-3xl font-medium tracking-tight text-balance md:text-4xl">
          Order Successfully Placed!
        </h1>

        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Thank you for your order. We have received your order and will contact you shortly to confirm delivery details.
        </p>

        <div className="mt-8 rounded-lg border bg-card p-6 text-left">
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Order Number</span>
              <span className="text-sm font-medium">{orderNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Invoice Number</span>
              <span className="text-sm font-medium">{invoiceNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Date</span>
              <span className="text-sm font-medium">{new Date().toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <button
            onClick={handleDownloadInvoice}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-white transition-colors hover:bg-secondary shadow-lg"
          >
            <Download className="size-4" />
            Download Invoice
          </button>

          <button
            onClick={() => router.push('/shop')}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-primary/30 px-6 text-sm font-medium text-primary transition-colors hover:bg-primary/5"
          >
            <ShoppingBag className="size-4" />
            Continue Shopping
          </button>
        </div>

        <div className="mt-12 rounded-lg border bg-muted/60 p-6 text-left">
          <h3 className="font-display text-sm font-medium">What happens next?</h3>
          <ol className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <span className="font-medium text-foreground">1.</span>
              Our team confirms product availability
            </li>
            <li className="flex gap-2">
              <span className="font-medium text-foreground">2.</span>
              We contact you to confirm delivery details
            </li>
            <li className="flex gap-2">
              <span className="font-medium text-foreground">3.</span>
              Delivery charges are confirmed
            </li>
            <li className="flex gap-2">
              <span className="font-medium text-foreground">4.</span>
              Arrange payment and delivery
            </li>
          </ol>
        </div>

        <div className="mt-8 text-sm text-muted-foreground">
          <p>If you have any questions, please contact us:</p>
          <p className="mt-2">
            <a href="tel:+254135370940" className="text-primary hover:underline">
              Phone: +254 135 370 940
            </a>
          </p>
          <p>
            <a href="mailto:twyfordtilesltd@gmail.com" className="text-primary hover:underline">
              Email: twyfordtilesltd@gmail.com
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<div className="container-page py-12"><p className="text-muted-foreground">Loading...</p></div>}>
      <OrderConfirmationContent />
    </Suspense>
  )
}
