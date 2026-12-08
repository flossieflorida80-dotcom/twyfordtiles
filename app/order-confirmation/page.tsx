'use client'

import { Suspense, useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { ArrowRight, Download, ShoppingBag, CheckCircle, FileText } from 'lucide-react'
import { jsPDF } from 'jspdf'

function OrderConfirmationContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [orderNumber, setOrderNumber] = useState<string>('')
  const [invoiceNumber, setInvoiceNumber] = useState<string>('')
  const [orderData, setOrderData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const orderNum = searchParams.get('orderNumber')
    const invoiceNum = searchParams.get('invoiceNumber')

    console.log('[ORDER CONFIRMATION] Page loaded with params:', { orderNum, invoiceNum })

    if (!orderNum || !invoiceNum) {
      console.error('[ORDER CONFIRMATION] Missing order parameters, redirecting to home')
      router.push('/')
      return
    }

    setOrderNumber(orderNum)
    setInvoiceNumber(invoiceNum)

    // Read order data from localStorage
    try {
      const lastOrder = localStorage.getItem('lastOrder')
      console.log('[ORDER CONFIRMATION] localStorage lastOrder:', lastOrder ? 'found' : 'not found')

      if (lastOrder) {
        const parsedOrder = JSON.parse(lastOrder)
        console.log('[ORDER CONFIRMATION] Order data loaded:', parsedOrder.orderData)
        setOrderData(parsedOrder.orderData)
      } else {
        console.error('[ORDER CONFIRMATION] No order data found in localStorage')
        // Show a message instead of redirecting
        setOrderData({
          orderNumber: orderNum,
          invoiceNumber: invoiceNum,
          customer: {
            fullName: 'Order submitted successfully',
            phone: '',
            email: '',
            deliveryLocation: '',
          },
          items: [],
          grandTotal: 0,
          createdAt: new Date().toISOString(),
        })
      }
    } catch (error) {
      console.error('[ORDER CONFIRMATION] Failed to parse order data from localStorage:', error)
    }

    setLoading(false)
  }, [searchParams, router])

  const handleDownloadInvoice = () => {
    if (!orderData) return

    const doc = new jsPDF()
    const pageWidth = doc.internal.pageSize.getWidth()
    const pageHeight = doc.internal.pageSize.getHeight()
    const margin = 20
    let y = margin

    // Add header with navy background
    doc.setFillColor(18, 59, 99)
    doc.rect(0, 0, pageWidth, 40, 'F')

    // Add company name in white
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(28)
    doc.setFont('helvetica', 'bold')
    doc.text('Twyford Tiles Kenya', margin, 25)

    // Add invoice label
    doc.setFontSize(14)
    doc.setFont('helvetica', 'normal')
    doc.text('INVOICE', pageWidth - margin - 20, 25, { align: 'right' })

    // Reset y position
    y = 55

    // Add invoice details box
    doc.setDrawColor(18, 59, 99)
    doc.setLineWidth(0.5)
    doc.rect(margin, y, pageWidth - margin * 2, 35, 'D')

    // Invoice details
    doc.setTextColor(18, 59, 99)
    doc.setFontSize(10)
    doc.setFont('helvetica', 'bold')
    doc.text('Invoice Number:', margin + 5, y + 10)
    doc.text('Order Number:', margin + 5, y + 20)
    doc.text('Invoice Date:', margin + 5, y + 30)

    doc.setTextColor(50, 50, 50)
    doc.setFont('helvetica', 'normal')
    doc.text(invoiceNumber, margin + 50, y + 10)
    doc.text(orderNumber, margin + 50, y + 20)
    doc.text(new Date().toLocaleDateString(), margin + 50, y + 30)

    // Reset y
    y = 100

    // Add customer details section
    doc.setTextColor(18, 59, 99)
    doc.setFontSize(12)
    doc.setFont('helvetica', 'bold')
    doc.text('Bill To:', margin, y)
    y += 8

    doc.setTextColor(50, 50, 50)
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.text(orderData.customer.fullName, margin, y)
    y += 6
    doc.text(orderData.customer.phone, margin, y)
    y += 6
    if (orderData.customer.email) {
      doc.text(orderData.customer.email, margin, y)
      y += 6
    }
    doc.text(orderData.customer.deliveryLocation, margin, y)
    y += 15

    // Add table header
    doc.setFillColor(18, 59, 99)
    doc.rect(margin, y, pageWidth - margin * 2, 12, 'F')
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(10)
    doc.setFont('helvetica', 'bold')
    doc.text('Product', margin + 5, y + 8)
    doc.text('Size', margin + 60, y + 8)
    doc.text('Price/Pack', margin + 95, y + 8)
    doc.text('Packs', margin + 135, y + 8)
    doc.text('Pieces/Pack', margin + 155, y + 8)
    doc.text('Total', pageWidth - margin - 5, y + 8, { align: 'right' })
    y += 12

    // Add items
    doc.setTextColor(50, 50, 50)
    doc.setFont('helvetica', 'normal')
    orderData.items.forEach((item: any) => {
      if (y > pageHeight - 60) {
        doc.addPage()
        y = margin
        // Add header on new page
        doc.setFillColor(18, 59, 99)
        doc.rect(0, 0, pageWidth, 40, 'F')
        doc.setTextColor(255, 255, 255)
        doc.setFontSize(28)
        doc.setFont('helvetica', 'bold')
        doc.text('Twyford Tiles Kenya', margin, 25)
        doc.setFontSize(14)
        doc.setFont('helvetica', 'normal')
        doc.text('INVOICE (CONTINUED)', pageWidth - margin - 20, 25, { align: 'right' })
        y = 55
      }

      // Alternate row background
      const rowIndex = orderData.items.indexOf(item)
      if (rowIndex % 2 === 0) {
        doc.setFillColor(249, 250, 251)
        doc.rect(margin, y, pageWidth - margin * 2, 10, 'F')
      }

      doc.text(item.name.substring(0, 35), margin + 5, y + 7)
      doc.text(item.dimensions, margin + 60, y + 7)
      doc.text(`KES ${item.pricePerPack.toLocaleString()}`, margin + 95, y + 7)
      doc.text(item.quantity.toString(), margin + 135, y + 7)
      doc.text(item.piecesPerPack ? item.piecesPerPack.toString() : 'N/A', margin + 155, y + 7)
      doc.text(`KES ${item.lineTotal.toLocaleString()}`, pageWidth - margin - 5, y + 7, { align: 'right' })
      y += 10
    })

    // Add total section
    y += 10
    doc.setDrawColor(18, 59, 99)
    doc.setLineWidth(1)
    doc.line(margin, y, pageWidth - margin, y)
    y += 15

    doc.setTextColor(18, 59, 99)
    doc.setFontSize(14)
    doc.setFont('helvetica', 'bold')
    doc.text('Grand Total:', margin, y)
    doc.text(`KES ${orderData.grandTotal.toLocaleString()}`, pageWidth - margin - 5, y, { align: 'right' })

    // Add footer
    y = pageHeight - 40
    doc.setDrawColor(229, 231, 235)
    doc.setLineWidth(0.5)
    doc.line(margin, y, pageWidth - margin, y)
    y += 10

    doc.setTextColor(100, 100, 100)
    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    doc.text('Thank you for your order!', margin, y)
    y += 6
    doc.text('Twyford Tiles Kenya', margin, y)
    y += 6
    doc.text('Phone: +254 135 370 940', margin, y)
    y += 6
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

  if (loading) {
    return (
      <div className="container-page py-12">
        <p className="text-muted-foreground">Loading order details...</p>
      </div>
    )
  }

  return (
    <div className="container-page py-12 md:py-20">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex justify-center">
          <div className="flex size-20 items-center justify-center rounded-full bg-green-100">
            <CheckCircle className="size-10 text-green-600" />
          </div>
        </div>

        <h1 className="font-display text-3xl font-medium tracking-tight text-balance text-center md:text-4xl">
          Your Order Has Been Placed Successfully!
        </h1>

        <p className="mt-4 text-base leading-relaxed text-muted-foreground text-center">
          Thank you for shopping with Twyford Tiles Kenya. Please check your email to confirm and review your order invoice.
        </p>

        {/* Email Notification */}
        <div className="mt-6 rounded-lg border border-blue-200 bg-blue-50 p-4 text-center">
          <p className="text-sm font-medium text-blue-900">
            Your invoice has been sent to your email address. Please check your inbox and spam folder.
          </p>
        </div>

        {/* Order Summary */}
        <div className="mt-8 rounded-lg border bg-card p-6">
          <h2 className="font-display text-xl font-medium mb-4">Order Summary</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Order Number</p>
              <p className="text-sm font-medium">{orderNumber}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Invoice Number</p>
              <p className="text-sm font-medium">{invoiceNumber}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Customer Name</p>
              <p className="text-sm font-medium">{orderData?.customer.fullName}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Order Date</p>
              <p className="text-sm font-medium">{orderData?.createdAt ? new Date(orderData.createdAt).toLocaleDateString() : new Date().toLocaleDateString()}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Phone Number</p>
              <p className="text-sm font-medium">{orderData?.customer.phone}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Total Amount</p>
              <p className="text-sm font-medium">KES {orderData?.grandTotal.toLocaleString()}</p>
            </div>
            <div className="space-y-2 md:col-span-2">
              <p className="text-sm text-muted-foreground">Delivery Location</p>
              <p className="text-sm font-medium">{orderData?.customer.deliveryLocation}</p>
            </div>
          </div>
        </div>

        {/* Invoice Preview */}
        <div className="mt-8 rounded-lg border bg-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl font-medium">Invoice</h2>
            <button
              onClick={handleDownloadInvoice}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-white transition-colors hover:bg-secondary"
            >
              <Download className="size-4" />
              Download PDF
            </button>
          </div>

          <div className="rounded-lg border bg-muted/30 p-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b pb-4">
                <div>
                  <p className="font-display text-lg font-medium text-primary">Twyford Tiles Kenya</p>
                  <p className="text-sm text-muted-foreground">Invoice: {invoiceNumber}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Date</p>
                  <p className="text-sm font-medium">{new Date().toLocaleDateString()}</p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium">Bill To:</p>
                <p className="text-sm text-muted-foreground">{orderData?.customer.fullName}</p>
                <p className="text-sm text-muted-foreground">{orderData?.customer.phone}</p>
                {orderData?.customer.email && (
                  <p className="text-sm text-muted-foreground">{orderData.customer.email}</p>
                )}
                <p className="text-sm text-muted-foreground">{orderData?.customer.deliveryLocation}</p>
              </div>

              <div className="mt-4">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Product</th>
                      <th className="text-left py-2">Size</th>
                      <th className="text-right py-2">Price/Pack</th>
                      <th className="text-right py-2">Packs</th>
                      <th className="text-right py-2">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orderData?.items.map((item: any, index: number) => (
                      <tr key={index} className="border-b">
                        <td className="py-2">{item.name}</td>
                        <td className="py-2">{item.dimensions}</td>
                        <td className="py-2 text-right">KES {item.pricePerPack.toLocaleString()}</td>
                        <td className="py-2 text-right">{item.quantity}</td>
                        <td className="py-2 text-right">KES {item.lineTotal.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-4 pt-4 border-t">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Grand Total</span>
                  <span className="font-display text-lg font-bold text-primary">
                    KES {orderData?.grandTotal.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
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

        <div className="mt-8 text-sm text-muted-foreground text-center">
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

        <div className="mt-8 text-sm text-muted-foreground text-center">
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
