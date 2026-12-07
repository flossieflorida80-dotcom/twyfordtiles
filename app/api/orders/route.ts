import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { jsPDF } from 'jspdf'
import { products } from '@/lib/products'

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('[ORDER API] RESEND_API_KEY is not configured')
    return null
  }
  return new Resend(apiKey)
}

function getSiteUrl(request: NextRequest): string {
  // Use NEXT_PUBLIC_SITE_URL if set and not localhost
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  if (siteUrl && !siteUrl.includes('localhost')) {
    return siteUrl
  }
  // Fallback to request URL
  const url = request.nextUrl.clone()
  return `${url.protocol}//${url.host}`
}

export async function POST(request: NextRequest) {
  console.log('[ORDER API] ==================================')
  console.log('[ORDER API] Starting order submission')
  const siteUrl = getSiteUrl(request)
  console.log('[ORDER API] Site URL:', siteUrl)

  try {
    const body = await request.json()
    console.log('[ORDER API] Request body received:', {
      fullName: body.fullName,
      phone: body.phone,
      email: body.email,
      deliveryLocation: body.deliveryLocation,
      itemCount: body.items?.length,
      items: body.items,
    })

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
      console.error('[ORDER API] Validation failed: Missing required fields', {
        hasFullName: !!fullName,
        hasPhone: !!phone,
        hasDeliveryLocation: !!deliveryLocation,
        hasItems: !!items,
        itemsLength: items?.length,
      })
      return NextResponse.json(
        { error: 'Missing required fields. Please ensure you have products in your cart.' },
        { status: 400 }
      )
    }

    // Validate phone format (basic validation)
    const phoneRegex = /^\+?[0-9]{10,15}$/
    if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
      console.error('[ORDER API] Validation failed: Invalid phone format')
      return NextResponse.json(
        { error: 'Invalid phone number format' },
        { status: 400 }
      )
    }

    // Validate email format if provided
    if (email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        console.error('[ORDER API] Validation failed: Invalid email format')
        return NextResponse.json(
          { error: 'Invalid email format' },
          { status: 400 }
        )
      }
    }

    // Generate order and invoice numbers
    const orderNumber = `ORD-${Date.now()}`
    const invoiceNumber = `INV-${Date.now()}`
    console.log('[ORDER API] Generated order numbers:', { orderNumber, invoiceNumber })

    // Calculate totals
    let grandTotal = 0
    const orderItems = items.map((item: any) => {
      const product = products.find(p => p.id === item.productId)
      if (!product || !product.price) {
        console.error('[ORDER API] Product validation failed:', item.productId)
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

    console.log('[ORDER API] Order items calculated:', { itemCount: orderItems.length, grandTotal })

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

    console.log('[ORDER API] Order data created successfully')

    // Generate invoice PDF
    console.log('[ORDER API] Generating invoice PDF')
    const pdfBytes = await generateInvoicePDF(orderData)
    console.log('[ORDER API] Invoice PDF generated successfully')

    // Send order notification email to business with invoice attached
    const businessEmailHtml = generateBusinessEmailHTML(orderData, siteUrl)
    let businessEmailSent = false
    let businessEmailError = null
    let businessEmailMessageId = null

    try {
      const resend = getResendClient()
      if (!resend) {
        throw new Error('Resend client not initialized - check RESEND_API_KEY')
      }

      const fromEmail = process.env.EMAIL_FROM || 'noreply@twyfordtilesltd.co.ke'
      const toEmail = process.env.ORDER_RECEIVER_EMAIL || 'twyfordtilesltd@gmail.com'

      console.log('[ORDER API] Sending business email from:', fromEmail, 'to:', toEmail)

      const emailResult = await resend.emails.send({
        from: fromEmail,
        to: toEmail,
        subject: `New Twyford Tiles Order — ${orderNumber}`,
        html: businessEmailHtml,
        attachments: [
          {
            filename: `Invoice-${invoiceNumber}.pdf`,
            content: Buffer.from(pdfBytes),
          },
        ],
      })
      businessEmailSent = true
      businessEmailMessageId = emailResult?.id
      console.log('[ORDER API] Business email sent successfully, Message ID:', businessEmailMessageId)
    } catch (emailError: any) {
      businessEmailError = emailError
      console.error('[ORDER API] Failed to send business email:', emailError)
      console.error('[ORDER API] Error details:', {
        message: emailError.message,
        response: emailError.response,
        statusCode: emailError.statusCode,
      })
      // Continue with order creation even if email fails
    }

    // Send confirmation email to customer if email provided
    let customerEmailSent = false
    let customerEmailError = null
    let customerEmailMessageId = null

    if (email) {
      const customerEmailHtml = generateCustomerEmailHTML(orderData, siteUrl)
      try {
        const resend = getResendClient()
        if (!resend) {
          throw new Error('Resend client not initialized')
        }

        const fromEmail = process.env.EMAIL_FROM || 'noreply@twyfordtilesltd.co.ke'

        console.log('[ORDER API] Sending customer email from:', fromEmail, 'to:', email)

        const emailResult = await resend.emails.send({
          from: fromEmail,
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
        customerEmailSent = true
        customerEmailMessageId = emailResult?.id
        console.log('[ORDER API] Customer email sent successfully, Message ID:', customerEmailMessageId)
      } catch (emailError: any) {
        customerEmailError = emailError
        console.error('[ORDER API] Failed to send customer email:', emailError)
        console.error('[ORDER API] Error details:', {
          message: emailError.message,
          response: emailError.response,
          statusCode: emailError.statusCode,
        })
        // Continue with order creation even if email fails
      }
    }

    console.log('[ORDER API] Order submission completed successfully')

    // Log email status
    console.log('[ORDER API] Email status:', {
      businessEmailSent,
      businessEmailMessageId,
      businessEmailError: businessEmailError ? businessEmailError.message : null,
      customerEmailSent,
      customerEmailMessageId,
      customerEmailError: customerEmailError ? customerEmailError.message : null,
    })

    return NextResponse.json({
      success: true,
      orderNumber,
      invoiceNumber,
      orderData,
      invoicePdf: pdfBytes.toString('base64'),
      emailStatus: {
        businessEmailSent,
        businessEmailMessageId,
        businessEmailError: businessEmailError ? businessEmailError.message : null,
        customerEmailSent,
        customerEmailMessageId,
        customerEmailError: customerEmailError ? customerEmailError.message : null,
      },
    })
  } catch (error: any) {
    console.error('[ORDER API] Order submission error:', error)
    console.error('[ORDER API] Error stack:', error.stack)
    return NextResponse.json(
      { 
        error: error.message || 'Failed to process order',
        details: process.env.NODE_ENV === 'development' ? error.stack : undefined
      },
      { status: 500 }
    )
  }
}

function generateInvoicePDF(orderData: any): Promise<Uint8Array> {
  return new Promise((resolve) => {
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
    doc.text(orderData.invoiceNumber, margin + 50, y + 10)
    doc.text(orderData.orderNumber, margin + 50, y + 20)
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

    resolve(doc.output('arraybuffer') as Uint8Array)
  })
}

function generateBusinessEmailHTML(orderData: any, siteUrl: string): string {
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
        .button { display: inline-block; padding: 12px 24px; background: #123B63; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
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

function generateCustomerEmailHTML(orderData: any, siteUrl: string): string {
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

          <div style="text-align: center; margin: 30px 0;">
            <a href="${siteUrl}" class="button">Visit Our Website</a>
          </div>

          <div class="footer">
            <p>Twyford Tiles Kenya</p>
            <p>Phone: +254 135 370 940 | Email: twyfordtilesltd@gmail.com</p>
            <p>Your invoice is attached to this email.</p>
            <p><a href="${siteUrl}">${siteUrl}</a></p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `
}
