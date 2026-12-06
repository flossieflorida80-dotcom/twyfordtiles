import type { CategorySlug } from './categories'

/**
 * Central product catalogue.
 *
 * Source of truth: the official Twyford Tiles website (twyfordtilesltd.co.ke).
 * - Sizes, images, box prices and pieces per box come from that site.
 * - The site lists its range as "Porcelain tile".
 * - Colour and design look describe what is visible in the product photograph.
 * - Fields set to `null` were NOT published and display as "To be confirmed".
 *   Never fill them with guesses — update them when Twyford supplies the data.
 *
 * To add a product, append an object built with `defineProduct`. Coverage per
 * box is calculated from the tile dimensions and pieces per box.
 *
 * This module is intentionally framework-agnostic so it can later be replaced
 * by a database or CMS behind a secure admin dashboard.
 */

export type Availability = 'available' | 'price-on-request'
export type PriceUnit = 'box' | 'm2'
export type DesignLook =
  | 'Marble effect'
  | 'Stone effect'
  | 'Wood effect'
  | 'Plain'
  | 'Textured relief'

export type Product = {
  id: string
  slug: string
  name: string
  sku: string | null
  categories: CategorySlug[]
  description: string
  look: DesignLook
  /** Colour as pictured in the product photograph. */
  colour: string
  /** Price in KES, or null when the price must be requested. */
  price: number | null
  priceUnit: PriceUnit
  images: { src: string; alt: string }[]
  dimensions: { widthMm: number; lengthMm: number }
  finish: string | null
  material: string | null
  piecesPerBox: number | null
  coveragePerBoxM2: number | null
  availability: Availability
  pictured: string[]
  featured: boolean
}

type ProductInput = Omit<
  Product,
  'id' | 'coveragePerBoxM2' | 'availability' | 'priceUnit' | 'sku' | 'material'
> & {
  sku?: string | null
  material?: string | null
  priceUnit?: PriceUnit
}

function defineProduct(input: ProductInput): Product {
  const { widthMm, lengthMm } = input.dimensions
  const coverage =
    input.piecesPerBox != null
      ? Math.round(((widthMm * lengthMm) / 1_000_000) * input.piecesPerBox * 100) / 100
      : null

  return {
    ...input,
    id: `twy-${widthMm}x${lengthMm}`,
    sku: input.sku ?? null,
    material: input.material === undefined ? 'Porcelain' : input.material,
    priceUnit: input.priceUnit ?? 'box',
    coveragePerBoxM2: coverage,
    availability: input.price != null ? 'available' : 'price-on-request',
  }
}

const img = (file: string, alt: string) => ({ src: `/images/tiles/${file}`, alt })

export const products: Product[] = [
  defineProduct({
    slug: 'warm-marble-look-wall-tile-20x30',
    name: 'Warm Marble-Look Wall Tile',
    categories: ['wall-tiles', 'bathroom-tiles', 'marble-effect-tiles', 'porcelain-tiles'],
    description:
      'A warm, gold-beige wall tile with soft cloud-like veining that brings depth and warmth to bathroom and vanity walls. The compact 20 × 30 cm format is easy to work around fittings and mirrors.',
    look: 'Marble effect',
    colour: 'Warm gold-beige',
    price: 1500,
    images: [img('200x300.jpg', 'Bathroom vanity wall finished in warm gold-beige marble-look 20 × 30 cm wall tiles')],
    dimensions: { widthMm: 200, lengthMm: 300 },
    finish: null,
    piecesPerBox: 25,
    pictured: ['Bathroom walls'],
    featured: true,
  }),
  defineProduct({
    slug: 'soft-grey-wall-tile-25x40',
    name: 'Soft Grey Wall Tile',
    categories: ['wall-tiles', 'bathroom-tiles', 'porcelain-tiles'],
    description:
      'A light grey and white wall tile for calm, contemporary bathrooms. Pictured as a half-height wainscot paired with a patterned shower wall.',
    look: 'Plain',
    colour: 'Light grey and white',
    price: 1640,
    images: [img('250x400.jpg', 'Modern bathroom with light grey 25 × 40 cm wall tiles behind a basin and wall-hung toilet')],
    dimensions: { widthMm: 250, lengthMm: 400 },
    finish: null,
    piecesPerBox: 15,
    pictured: ['Bathroom walls'],
    featured: false,
  }),
  defineProduct({
    slug: 'wave-relief-wall-tile-30x60',
    name: 'Wave Relief Wall Tile',
    categories: ['wall-tiles', 'kitchen-tiles', 'porcelain-tiles'],
    description:
      'A sculpted wave pattern in grey and white that turns a plain wall into a feature. Pictured across dining and kitchen walls, where the relief catches the light.',
    look: 'Textured relief',
    colour: 'Grey and white',
    price: 2100,
    images: [img('300x600.jpg', 'Dining room with grey and white wave relief 30 × 60 cm wall tiles')],
    dimensions: { widthMm: 300, lengthMm: 600 },
    finish: null,
    piecesPerBox: 8,
    pictured: ['Dining room walls', 'Kitchen walls'],
    featured: true,
  }),
  defineProduct({
    slug: 'classic-white-square-tile-20x20',
    name: 'Classic White Square Tile',
    categories: ['floor-tiles', 'porcelain-tiles'],
    description:
      'A clean, bright white square tile with crisp grout lines. Pictured as a floor in a light-filled reading room.',
    look: 'Plain',
    colour: 'White',
    price: null,
    images: [img('200x200.jpg', 'Reading room with a bright white 20 × 20 cm square tile floor')],
    dimensions: { widthMm: 200, lengthMm: 200 },
    finish: null,
    piecesPerBox: null,
    pictured: ['Living spaces'],
    featured: false,
  }),
  defineProduct({
    slug: 'white-marble-look-floor-tile-30x30',
    name: 'White Marble-Look Floor Tile',
    categories: ['floor-tiles', 'outdoor-tiles', 'marble-effect-tiles', 'porcelain-tiles'],
    description:
      'White tiles with fine charcoal veining, pictured flowing from a living room onto a covered terrace for a seamless indoor-outdoor look.',
    look: 'Marble effect',
    colour: 'White with charcoal veining',
    price: 900,
    images: [img('300x300.jpg', 'Living room and terrace floored in white marble-look 30 × 30 cm tiles')],
    dimensions: { widthMm: 300, lengthMm: 300 },
    finish: null,
    piecesPerBox: 17,
    pictured: ['Living room', 'Covered terrace'],
    featured: true,
  }),
  defineProduct({
    slug: 'gold-vein-marble-look-tile-40x40',
    name: 'Gold-Vein Marble-Look Tile',
    categories: ['floor-tiles', 'wall-tiles', 'marble-effect-tiles', 'porcelain-tiles'],
    description:
      'White marble-look tiles traced with warm gold veining. Pictured on both the floor and the feature wall of a bedroom suite.',
    look: 'Marble effect',
    colour: 'White with gold veining',
    price: 1200,
    images: [img('400x400.jpg', 'Bedroom with white and gold-vein marble-look 40 × 40 cm tiles on floor and wall')],
    dimensions: { widthMm: 400, lengthMm: 400 },
    finish: null,
    piecesPerBox: 12,
    pictured: ['Bedroom floor', 'Feature wall'],
    featured: true,
  }),
  defineProduct({
    slug: 'grey-stone-look-floor-tile-50x50',
    name: 'Grey Stone-Look Floor Tile',
    categories: ['floor-tiles', 'porcelain-tiles'],
    description:
      'A quiet mid-grey stone look with subtle texture, pictured across an open-plan living room and continuing up the fireplace wall.',
    look: 'Stone effect',
    colour: 'Mid grey',
    price: 1550,
    images: [img('500x500.jpg', 'Minimal living room with grey stone-look 50 × 50 cm floor tiles')],
    dimensions: { widthMm: 500, lengthMm: 500 },
    finish: null,
    piecesPerBox: 7,
    pictured: ['Living room floor'],
    featured: false,
  }),
  defineProduct({
    slug: 'ivory-marble-look-floor-tile-60x60',
    name: 'Ivory Marble-Look Floor Tile',
    categories: ['floor-tiles', 'marble-effect-tiles', 'porcelain-tiles'],
    description:
      'A generous 60 × 60 cm ivory tile with soft taupe veining, pictured across a bright living room with a matching feature wall behind the sofa.',
    look: 'Marble effect',
    colour: 'Ivory with taupe veining',
    price: 2550,
    images: [img('600x600.jpg', 'Bright living room floored in ivory marble-look 60 × 60 cm tiles')],
    dimensions: { widthMm: 600, lengthMm: 600 },
    finish: null,
    piecesPerBox: 4,
    pictured: ['Living room floor', 'Feature wall'],
    featured: true,
  }),
  defineProduct({
    slug: 'bright-white-marble-look-tile-60x120',
    name: 'Bright White Marble-Look Tile',
    categories: ['floor-tiles', 'kitchen-tiles', 'marble-effect-tiles', 'porcelain-tiles'],
    description:
      'Large 60 × 120 cm white tiles with soft grey veining that make kitchens feel open and bright, with fewer grout lines across the floor.',
    look: 'Marble effect',
    colour: 'White with grey veining',
    price: null,
    images: [img('600x1200.jpg', 'Classic white kitchen with large white marble-look 60 × 120 cm floor tiles')],
    dimensions: { widthMm: 600, lengthMm: 1200 },
    finish: null,
    piecesPerBox: null,
    pictured: ['Kitchen floor'],
    featured: false,
  }),
  defineProduct({
    slug: 'earth-onyx-look-feature-slab-75x150',
    name: 'Earth Onyx-Look Feature Slab',
    categories: ['floor-tiles', 'wall-tiles', 'marble-effect-tiles', 'porcelain-tiles'],
    description:
      'A dramatic, flowing pattern of grey, sand and rust tones on a 75 × 150 cm slab. Pictured as a full-height living room feature wall with a matching floor.',
    look: 'Marble effect',
    colour: 'Grey, sand and rust',
    price: null,
    images: [img('750x1500.jpg', 'Living room feature wall and floor in multi-tone onyx-look 75 × 150 cm slabs')],
    dimensions: { widthMm: 750, lengthMm: 1500 },
    finish: null,
    piecesPerBox: null,
    pictured: ['Feature wall', 'Living room floor'],
    featured: false,
  }),
  defineProduct({
    slug: 'emerald-marble-look-grand-slab-90x180',
    name: 'Emerald Marble-Look Grand Slab',
    categories: ['floor-tiles', 'wall-tiles', 'marble-effect-tiles', 'porcelain-tiles'],
    description:
      'The largest format in the range: a 90 × 180 cm slab in deep green marble tones. Pictured in a double-height restaurant and lounge, on floor and wall.',
    look: 'Marble effect',
    colour: 'Emerald green',
    price: null,
    images: [img('900x1800.jpg', 'Double-height restaurant lounge with emerald marble-look 90 × 180 cm slabs')],
    dimensions: { widthMm: 900, lengthMm: 1800 },
    finish: null,
    piecesPerBox: null,
    pictured: ['Commercial floor', 'Commercial feature wall'],
    featured: true,
  }),
  defineProduct({
    slug: 'light-oak-wood-look-plank-10x60',
    name: 'Light Oak Wood-Look Plank',
    categories: ['floor-tiles', 'wood-effect-tiles', 'porcelain-tiles'],
    description:
      'A slim 10 × 60 cm plank with a pale oak grain, pictured as a living room floor with a matching wood-look skirting.',
    look: 'Wood effect',
    colour: 'Pale oak',
    price: null,
    images: [img('100x600.jpg', 'Living room with pale oak wood-look 10 × 60 cm plank tiles')],
    dimensions: { widthMm: 100, lengthMm: 600 },
    finish: null,
    piecesPerBox: null,
    pictured: ['Living room floor'],
    featured: false,
  }),
  defineProduct({
    slug: 'pale-grey-sandstone-look-tile-60x60',
    name: 'Pale Grey Sandstone-Look Tile',
    categories: ['floor-tiles', 'porcelain-tiles'],
    description:
      'A soft, pale grey stone look with a gentle sandstone grain. Pictured under a long dining table where its calm surface lets furniture take centre stage.',
    look: 'Stone effect',
    colour: 'Pale grey',
    price: null,
    images: [img('598x598.jpg', 'Dining room with pale grey sandstone-look 59.8 × 59.8 cm floor tiles')],
    dimensions: { widthMm: 598, lengthMm: 598 },
    finish: null,
    piecesPerBox: null,
    pictured: ['Dining room floor'],
    featured: false,
  }),
  defineProduct({
    slug: 'grey-marble-look-slab-60x120',
    name: 'Grey Marble-Look Slab',
    categories: ['floor-tiles', 'wall-tiles', 'bathroom-tiles', 'marble-effect-tiles', 'porcelain-tiles'],
    description:
      'A rich grey marble look with fine white veining. Pictured across the floor, fireplace surround and bathing area of an open-plan bedroom suite.',
    look: 'Marble effect',
    colour: 'Grey with white veining',
    price: null,
    images: [img('598x1198.jpg', 'Bedroom suite with grey marble-look 59.8 × 119.8 cm slabs on floor and fireplace wall')],
    dimensions: { widthMm: 598, lengthMm: 1198 },
    finish: null,
    piecesPerBox: null,
    pictured: ['Bedroom floor', 'Fireplace wall', 'Bathing area'],
    featured: true,
  }),
  defineProduct({
    slug: 'sand-stone-look-plank-30x120',
    name: 'Sand Stone-Look Plank',
    categories: ['outdoor-tiles', 'floor-tiles', 'porcelain-tiles'],
    description:
      'A warm sand-coloured stone look in a long 30 × 120 cm plank, pictured on garden steps and stepping stones. Ask our team to confirm its suitability for your outdoor area.',
    look: 'Stone effect',
    colour: 'Warm sand',
    price: null,
    images: [img('300x1200.jpg', 'Garden steps and stepping stones in sand stone-look 30 × 120 cm tiles')],
    dimensions: { widthMm: 300, lengthMm: 1200 },
    finish: null,
    piecesPerBox: null,
    pictured: ['Garden steps', 'Patio'],
    featured: false,
  }),
  defineProduct({
    slug: 'natural-oak-wood-look-plank-20x120',
    name: 'Natural Oak Wood-Look Plank',
    categories: ['floor-tiles', 'wood-effect-tiles', 'porcelain-tiles'],
    description:
      'A natural mid-oak grain on a long 20 × 120 cm plank. Pictured laid in a herringbone pattern across a spacious bedroom.',
    look: 'Wood effect',
    colour: 'Natural oak',
    price: null,
    images: [img('200x1200.jpg', 'Bedroom with natural oak wood-look 20 × 120 cm planks laid in herringbone')],
    dimensions: { widthMm: 200, lengthMm: 1200 },
    finish: null,
    piecesPerBox: null,
    pictured: ['Bedroom floor'],
    featured: true,
  }),
]

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug)
}

export function getProductById(id: string) {
  return products.find((product) => product.id === id)
}

export function getProductsByCategory(slug: CategorySlug) {
  return products.filter((product) => product.categories.includes(slug))
}

export function getFeaturedProducts() {
  return products.filter((product) => product.featured)
}

export function getRelatedProducts(product: Product, limit = 4) {
  return products
    .filter((candidate) => candidate.id !== product.id)
    .map((candidate) => ({
      candidate,
      score:
        candidate.categories.filter((c) => product.categories.includes(c)).length +
        (candidate.look === product.look ? 2 : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ candidate }) => candidate)
}

export function formatSize(product: Pick<Product, 'dimensions'>) {
  const toCm = (mm: number) => (mm / 10).toString()
  return `${toCm(product.dimensions.widthMm)} × ${toCm(product.dimensions.lengthMm)} cm`
}

export function formatSizeMm(product: Pick<Product, 'dimensions'>) {
  return `${product.dimensions.widthMm} × ${product.dimensions.lengthMm} mm`
}

export function pricePerSquareMetre(product: Product) {
  if (product.price == null || product.coveragePerBoxM2 == null) return null
  if (product.priceUnit === 'm2') return product.price
  return product.price / product.coveragePerBoxM2
}

export const TO_BE_CONFIRMED = 'To be confirmed'
