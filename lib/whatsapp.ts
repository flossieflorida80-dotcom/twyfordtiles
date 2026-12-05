import type { CartLine } from './cart'
import { formatKES } from './format'
import { formatSize, type Product } from './products'
import { whatsappLink } from './site-config'

export type OrderCustomer = {
  fullName: string
  phone: string
  email?: string
  location: string
  instructions?: string
}

export type QuoteRequest = {
  name: string
  phone: string
  email?: string
  product: string
  tileSize: string
  quantity: string
  location: string
  requirements?: string
}

const orNotProvided = (value?: string) => (value && value.trim() ? value.trim() : 'Not provided')

function unitPriceLabel(product: Product) {
  if (product.price == null) return 'Price on request'
  return `${formatKES(product.price)} per ${product.priceUnit === 'm2' ? 'm²' : 'box'}`
}

export function buildOrderMessage(lines: CartLine[], customer: OrderCustomer) {
  const subtotal = lines.reduce((sum, line) => sum + (line.lineTotal ?? 0), 0)
  const hasUnpriced = lines.some((line) => line.lineTotal == null)

  const items = lines.map((line, index) => {
    const { product } = line
    const unit = product.priceUnit === 'm2' ? 'm²' : line.quantity === 1 ? 'box' : 'boxes'
    return [
      `${index + 1}. ${product.name}`,
      `   Size: ${formatSize(product)}`,
      ...(line.finish ? [`   Finish: ${line.finish}`] : []),
      `   Unit Price: ${unitPriceLabel(product)}`,
      `   Quantity: ${line.quantity} ${unit}`,
      `   Line Subtotal: ${line.lineTotal != null ? formatKES(line.lineTotal) : 'To be quoted'}`,
    ].join('\n')
  })

  return [
    '*TWYFORD TILES – NEW CUSTOMER ORDER*',
    '',
    '*Customer Information:*',
    `Full Name: ${customer.fullName.trim()}`,
    `Phone Number: ${customer.phone.trim()}`,
    `Email: ${orNotProvided(customer.email)}`,
    `Delivery Location: ${customer.location.trim()}`,
    '',
    '*ORDER DETAILS:*',
    '',
    items.join('\n\n'),
    '',
    `Product Subtotal: ${formatKES(subtotal)}`,
    'Delivery Charges: To Be Confirmed',
    `Total Product Amount: ${formatKES(subtotal)}${hasUnpriced ? ' (excludes items priced on request)' : ''}`,
    '',
    '*Additional Instructions:*',
    orNotProvided(customer.instructions),
    '',
    'Please confirm product availability, delivery charges and payment arrangements with the customer.',
  ].join('\n')
}

export function buildQuoteMessage(quote: QuoteRequest) {
  return [
    '*TWYFORD TILES – QUOTATION REQUEST*',
    '',
    '*Customer Information:*',
    `Name: ${quote.name.trim()}`,
    `Phone Number: ${quote.phone.trim()}`,
    `Email: ${orNotProvided(quote.email)}`,
    '',
    '*Project Details:*',
    `Product: ${quote.product.trim()}`,
    `Tile Size: ${quote.tileSize.trim()}`,
    `Quantity Required: ${quote.quantity.trim()}`,
    `Project Location: ${quote.location.trim()}`,
    '',
    '*Additional Requirements:*',
    orNotProvided(quote.requirements),
    '',
    'Please send a quotation including availability, pricing and delivery charges.',
  ].join('\n')
}

export function buildProductEnquiry(product: Product, quantity: number) {
  return [
    `Hello Twyford Tiles, I'm interested in the ${product.name} (${formatSize(product)}).`,
    `Quantity: ${quantity} ${quantity === 1 ? 'box' : 'boxes'}`,
    `Listed price: ${unitPriceLabel(product)}`,
    'Please confirm availability and delivery to my location.',
  ].join('\n')
}

export { whatsappLink }
