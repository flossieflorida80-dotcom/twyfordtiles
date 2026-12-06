import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { jsPDF } from 'jspdf'
import { products } from '@/lib/products'

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    throw new Error('RESEND_API_KEY is not configured')
  }
  return new Resend(apiKey)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const {
      fullName,
      phone,
      email,
      deliveryLocation,
      orderNotes,
      items,
    } = body

    // Validate required fields
    if (!fullName || !phone || !deliveryLocation || !items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate phone format (basic validation)
    const phoneRegex = /^\+?[0-9]{10,15}$/
    if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
      return NextResponse.json(
        { error: 'Invalid phone number format' },
        { status: 400 }
      )
    }

    // Validate email format if provided
    if (email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        return NextResponse.json(
          { error: 'Invalid email format' },
          { status: 400 }
        )
      }
    }

    // Generate order and invoice numbers
    const orderNumber = `ORD-${Date.now()}`
    const invoiceNumber = `INV-${Date.now()}`

    // Calculate totals
    let grandTotal = 0
    const orderItems = items.map((item: any) => {
      const product = products.find(p => p.id === item.productId)
      if (!product || !product.price) {
        throw new Error(`Product not found or price not available: ${item.productId}`)
      }

      const lineTotal = product.price * item.quantity
      grandTotal += lineTotal

      return {
        productId: product.id,
        name: product.name,
        dimensions: `${product.dimensions.widthMm / 10} × ${product.dimensions.lengthMm / 10} cm`,
        pricePerPack: product.price,
        quantity: item.quantity,
        piecesPerPack: product.piecesPerBox,
        lineTotal,
      }
    })

    // Create order data
    const orderData = {
      orderNumber,
      invoiceNumber,
      customer: {
        fullName,
        phone,
        email,
        deliveryLocation,
      },
      orderNotes,
      items: orderItems,
      grandTotal,
      createdAt: new Date().toISOString(),
    }

    // Generate invoice PDF
    const pdfBytes = await generateInvoicePDF(orderData)

    // Send order notification email to business
    const businessEmailHtml = generateBusinessEmailHTML(orderData)
    try {
      const resend = getResendClient()
      await resend.emails.send({
        from: process.env.EMAIL_FROM || 'noreply@twyfordtilesltd.co.ke',
        to: process.env.ORDER_RECEIVER_EMAIL || 'twyfordtilesltd@gmail.com',
        subject: `New Twyford Tiles Order — ${orderNumber}`,
        html: businessEmailHtml,
      })
    } catch (emailError) {
      console.error('Failed to send business email:', emailError)
      // Continue with order creation even if email fails
    }

    // Send confirmation email to customer if email provided
    if (email) {
      const customerEmailHtml = generateCustomerEmailHTML(orderData)
      try {
        const resend = getResendClient()
        await resend.emails.send({
          from: process.env.EMAIL_FROM || 'noreply@twyfordtilesltd.co.ke',
          to: email,
          subject: `Order Confirmation — ${orderNumber}`,
          html: customerEmailHtml,
          attachments: [
            {
              filename: `Invoice-${invoiceNumber}.pdf`,
              content: Buffer.from(pdfBytes),
            },
          ],
        })
      } catch (emailError) {
        console.error('Failed to send customer email:', emailError)
        // Continue with order creation even if email fails
      }
    }

    return NextResponse.json({
      success: true,
      orderNumber,
      invoiceNumber,
      orderData,
      invoicePdf: pdfBytes.toString('base64'),
    })
  } catch (error) {
    console.error('Order submission error:', error)
    return NextResponse.json(
      { error: 'Failed to process order' },
      { status: 500 }
    )
  }
}

function generateInvoicePDF(orderData: any): Promise<Uint8Array> {
  return new Promise((resolve) => {
    const doc = new jsPDF()
    const pageWidth = doc.internal.pageSize.getWidth()
    const margin = 20
    let y = margin

    // Add title
    doc.setFontSize(24)
    doc.setTextColor(18, 59, 99) // Navy color
    doc.text('Twyford Tiles Kenya', margin, y)
    y += 10

    // Add invoice number and date
    doc.setFontSize(12)
    doc.setTextColor(100, 100, 100)
    doc.text(`Invoice: ${orderData.invoiceNumber}`, margin, y)
    y += 7
    doc.text(`Order: ${orderData.orderNumber}`, margin, y)
    y += 7
    doc.text(`Date: ${new Date().toLocaleDateString()}`, margin, y)
    y += 15

    // Add customer details
    doc.setFontSize(14)
    doc.setTextColor(0, 0, 0)
    doc.text('Bill To:', margin, y)
    y += 7
    doc.setFontSize(11)
    doc.setTextColor(100, 100, 100)
    doc.text(orderData.customer.fullName, margin, y)
    y += 7
    doc.text(orderData.customer.phone, margin, y)
    y += 7
    if (orderData.customer.email) {
      doc.text(orderData.customer.email, margin, y)
      y += 7
    }
    doc.text(orderData.customer.deliveryLocation, margin, y)
    y += 15

    // Add table header
    doc.setFillColor(18, 59, 99)
    doc.rect(margin, y, pageWidth - margin * 2, 10, 'F')
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(10)
    doc.text('Product', margin + 5, y + 7)
    doc.text('Price', margin + 80, y + 7)
    doc.text('Packs', margin + 120, y + 7)
    doc.text('Total', margin + 150, y + 7)
    y += 10

    // Add items
    doc.setTextColor(0, 0, 0)
    orderData.items.forEach((item: any) => {
      if (y > 250) {
        doc.addPage()
        y = margin
      }
      doc.text(item.name.substring(0, 30), margin + 5, y + 7)
      doc.text(`KES ${item.pricePerPack.toLocaleString()}`, margin + 80, y + 7)
      doc.text(item.quantity.toString(), margin + 120, y + 7)
      doc.text(`KES ${item.lineTotal.toLocaleString()}`, margin + 150, y + 7)
      y += 10
    })

    // Add total
    y += 10
    doc.setDrawColor(18, 59, 99)
    doc.line(margin, y, pageWidth - margin, y)
    y += 10
    doc.setFontSize(14)
    doc.setTextColor(18, 59, 99)
    doc.text(`Total: KES ${orderData.grandTotal.toLocaleString()}`, margin, y)

    // Add footer
    y += 30
    doc.setFontSize(10)
    doc.setTextColor(100, 100, 100)
    doc.text('Thank you for your order!', margin, y)
    y += 7
    doc.text('Twyford Tiles Kenya', margin, y)
    y += 7
    doc.text('Phone: +254 135 370 940', margin, y)
    y += 7
    doc.text('Email: twyfordtilesltd@gmail.com', margin, y)

    resolve(doc.output('arraybuffer') as Uint8Array)
  })
}

function generateBusinessEmailHTML(orderData: any): string {
  const itemsTable = orderData.items.map((item: any) => `
    <tr>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">${item.name}</td>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">${item.dimensions}</td>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">KES ${item.pricePerPack.toLocaleString()}</td>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">${item.quantity}</td>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">${item.piecesPerPack || 'N/A'}</td>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">KES ${item.lineTotal.toLocaleString()}</td>
    </tr>
  `).join('')

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #123B63; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; background: #f9f9f9; }
        .table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        .table th { background: #123B63; color: white; padding: 12px; text-align: left; }
        .table td { padding: 12px; border-bottom: 1px solid #e5e7eb; }
        .total { font-size: 18px; font-weight: bold; text-align: right; margin-top: 20px; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Twyford Tiles Kenya</h1>
          <p>New Order Received</p>
        </div>
        <div class="content">
          <h2>Order Details</h2>
          <p><strong>Order Number:</strong> ${orderData.orderNumber}</p>
          <p><strong>Invoice Number:</strong> ${orderData.invoiceNumber}</p>
          <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>

          <h3>Customer Information</h3>
          <p><strong>Name:</strong> ${orderData.customer.fullName}</p>
          <p><strong>Phone:</strong> ${orderData.customer.phone}</p>
          <p><strong>Email:</strong> ${orderData.customer.email || 'Not provided'}</p>
          <p><strong>Delivery Location:</strong> ${orderData.customer.deliveryLocation}</p>
          ${orderData.orderNotes ? `<p><strong>Order Notes:</strong> ${orderData.orderNotes}</p>` : ''}

          <h3>Order Items</h3>
          <table class="table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Size</th>
                <th>Price/Pack</th>
                <th>Packs</th>
                <th>Pieces/Pack</th>
                <th>Line Total</th>
              </tr>
            </thead>
            <tbody>
              ${itemsTable}
            </tbody>
          </table>

          <div class="total">
            Grand Total: KES ${orderData.grandTotal.toLocaleString()}
          </div>
        </div>
        <div class="footer">
          <p>Twyford Tiles Kenya</p>
          <p>Phone: +254 135 370 940 | Email: twyfordtilesltd@gmail.com</p>
        </div>
      </div>
    </body>
    </html>
  `
}

function generateCustomerEmailHTML(orderData: any): string {
  const itemsTable = orderData.items.map((item: any) => `
    <tr>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">${item.name}</td>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">${item.dimensions}</td>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">KES ${item.pricePerPack.toLocaleString()}</td>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">${item.quantity}</td>
      <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">KES ${item.lineTotal.toLocaleString()}</td>
    </tr>
  `).join('')

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #123B63; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; background: #f9f9f9; }
        .table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        .table th { background: #123B63; color: white; padding: 12px; text-align: left; }
        .table td { padding: 12px; border-bottom: 1px solid #e5e7eb; }
        .total { font-size: 18px; font-weight: bold; text-align: right; margin-top: 20px; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
        .button { display: inline-block; padding: 12px 24px; background: #123B63; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Twyford Tiles Kenya</h1>
          <p>Order Confirmation</p>
        </div>
        <div class="content">
          <h2>Thank You for Your Order!</h2>
          <p>Dear ${orderData.customer.fullName},</p>
          <p>We have received your order and it is being processed. Below are your order details:</p>

          <p><strong>Order Number:</strong> ${orderData.orderNumber}</p>
          <p><strong>Invoice Number:</strong> ${orderData.invoiceNumber}</p>
          <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>

          <h3>Order Items</h3>
          <table class="table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Size</th>
                <th>Price/Pack</th>
                <th>Packs</th>
                <th>Line Total</th>
              </tr>
            </thead>
            <tbody>
              ${itemsTable}
            </tbody>
          </table>

          <div class="total">
            Grand Total: KES ${orderData.grandTotal.toLocaleString()}
          </div>

          <p><strong>Delivery Location:</strong> ${orderData.customer.deliveryLocation}</p>

          <p>We will contact you at ${orderData.customer.phone} to confirm delivery details.</p>

          <div class="footer">
            <p>Twyford Tiles Kenya</p>
            <p>Phone: +254 135 370 940 | Email: twyfordtilesltd@gmail.com</p>
            <p>Your invoice is attached to this email.</p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `
}
