export type CategorySlug =
  | 'floor-tiles'
  | 'wall-tiles'
  | 'bathroom-tiles'
  | 'kitchen-tiles'
  | 'outdoor-tiles'
  | 'porcelain-tiles'
  | 'ceramic-tiles'
  | 'wood-effect-tiles'
  | 'marble-effect-tiles'

export type Category = {
  slug: CategorySlug
  name: string
  shortName: string
  description: string
  seoTitle: string
  seoDescription: string
  image: string
}

export const categories: Category[] = [
  {
    slug: 'floor-tiles',
    name: 'Floor Tiles',
    shortName: 'Floor',
    description:
      'From compact 20 × 20 cm squares to generous 90 × 180 cm slabs — floor tiles for living rooms, bedrooms, offices and commercial spaces.',
    seoTitle: 'Floor Tiles in Kenya',
    seoDescription:
      'Shop modern floor tiles in Kenya. Compare sizes and box prices for marble, stone and wood effect floor tiles, and order on WhatsApp.',
    image: '/images/tiles/600x600.jpg',
  },
  {
    slug: 'wall-tiles',
    name: 'Wall Tiles',
    shortName: 'Wall',
    description:
      'Wall tiles for feature walls, splashbacks and bathrooms, including textured and marble-look designs.',
    seoTitle: 'Wall Tiles in Kenya',
    seoDescription:
      'Browse wall tiles in Kenya for bathrooms, kitchens and feature walls. See sizes, pieces per box and prices.',
    image: '/images/tiles/300x600.jpg',
  },
  {
    slug: 'bathroom-tiles',
    name: 'Bathroom Tiles',
    shortName: 'Bathroom',
    description:
      'Calm, easy-to-clean surfaces for bathroom walls and floors, from warm marble-look wall tiles to large grey slabs.',
    seoTitle: 'Bathroom Tiles in Kenya',
    seoDescription:
      'Bathroom tiles in Kenya for walls and floors. View sizes and box prices, then order on WhatsApp.',
    image: '/images/tiles/200x300.jpg',
  },
  {
    slug: 'kitchen-tiles',
    name: 'Kitchen Tiles',
    shortName: 'Kitchen',
    description:
      'Bright floors and characterful walls for kitchens and dining areas.',
    seoTitle: 'Kitchen Tiles in Kenya',
    seoDescription:
      'Kitchen floor and wall tiles in Kenya. Compare sizes and request pricing for large-format kitchen tiles.',
    image: '/images/tiles/600x1200.jpg',
  },
  {
    slug: 'outdoor-tiles',
    name: 'Outdoor Tiles',
    shortName: 'Outdoor',
    description:
      'Tiles pictured on patios, terraces and garden steps. Ask our team to confirm suitability for your outdoor area.',
    seoTitle: 'Outdoor Tiles in Kenya',
    seoDescription:
      'Outdoor tiles in Kenya for patios, terraces and steps. Ask Twyford Tiles to confirm the right tile for your project.',
    image: '/images/tiles/300x1200.jpg',
  },
  {
    slug: 'porcelain-tiles',
    name: 'Porcelain Tiles',
    shortName: 'Porcelain',
    description:
      'The Twyford range is listed as porcelain tile. Dense, hard-wearing and available in sizes up to 90 × 180 cm.',
    seoTitle: 'Porcelain Tiles in Nairobi',
    seoDescription:
      'Porcelain tiles in Nairobi and across Kenya. Explore marble, stone and wood effect porcelain tiles with box pricing.',
    image: '/images/tiles/598x1198.jpg',
  },
  {
    slug: 'ceramic-tiles',
    name: 'Ceramic Tiles',
    shortName: 'Ceramic',
    description:
      'Looking for ceramic tiles? Our team will confirm current ceramic stock, sizes and pricing for your project.',
    seoTitle: 'Ceramic Tiles in Nairobi',
    seoDescription:
      'Ask Twyford Tiles about ceramic tiles in Nairobi and across Kenya. Request a quotation on WhatsApp.',
    image: '/images/tiles/250x400.jpg',
  },
  {
    slug: 'wood-effect-tiles',
    name: 'Wood Effect Tiles',
    shortName: 'Wood Effect',
    description:
      'The warmth of timber planks with the practicality of tile — lay them straight or in herringbone.',
    seoTitle: 'Wood Effect Tiles in Kenya',
    seoDescription:
      'Wood effect plank tiles in Kenya, in 10 × 60 cm and 20 × 120 cm formats. Request pricing on WhatsApp.',
    image: '/images/tiles/200x1200.jpg',
  },
  {
    slug: 'marble-effect-tiles',
    name: 'Marble Effect Tiles',
    shortName: 'Marble Effect',
    description:
      'Veined whites, warm golds, greys and greens — the look of natural marble across a wide range of sizes.',
    seoTitle: 'Marble Effect Tiles in Kenya',
    seoDescription:
      'Marble effect tiles in Kenya in white, grey, gold and green tones. Compare sizes, box prices and order on WhatsApp.',
    image: '/images/tiles/400x400.jpg',
  },
]

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug)
}
