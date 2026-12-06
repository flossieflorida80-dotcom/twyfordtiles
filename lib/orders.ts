import { promises as fs } from 'fs'
import path from 'path'

export type Order = {
  id: string
  orderNumber: string
  invoiceNumber: string
  customer: {
    fullName: string
    phone: string
    email: string | null
    deliveryLocation: string
  }
  orderNotes: string | null
  items: {
    productId: string
    name: string
    dimensions: string
    pricePerPack: number
    quantity: number
    piecesPerPack: number | null
    lineTotal: number
  }[]
  grandTotal: number
  createdAt: string
  emailStatus?: {
    businessEmailSent: boolean
    businessEmailError: string | null
    customerEmailSent: boolean
    customerEmailError: string | null
  }
}

const ORDERS_FILE = path.join(process.cwd(), 'data', 'orders.json')

async function ensureOrdersFile() {
  const dir = path.dirname(ORDERS_FILE)
  try {
    await fs.access(dir)
  } catch {
    await fs.mkdir(dir, { recursive: true })
  }

  try {
    await fs.access(ORDERS_FILE)
  } catch {
    await fs.writeFile(ORDERS_FILE, '[]')
  }
}

export async function saveOrder(order: Order): Promise<void> {
  await ensureOrdersFile()
  const data = await fs.readFile(ORDERS_FILE, 'utf-8')
  const orders: Order[] = JSON.parse(data)
  orders.push(order)
  await fs.writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2))
}

export async function getOrderByNumber(orderNumber: string): Promise<Order | null> {
  await ensureOrdersFile()
  const data = await fs.readFile(ORDERS_FILE, 'utf-8')
  const orders: Order[] = JSON.parse(data)
  return orders.find(o => o.orderNumber === orderNumber) || null
}

export async function getOrderByInvoiceNumber(invoiceNumber: string): Promise<Order | null> {
  await ensureOrdersFile()
  const data = await fs.readFile(ORDERS_FILE, 'utf-8')
  const orders: Order[] = JSON.parse(data)
  return orders.find(o => o.invoiceNumber === invoiceNumber) || null
}
