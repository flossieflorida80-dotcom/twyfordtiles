import { getCategory } from './categories'
import { formatSize, formatSizeMm, type Product } from './products'

function normalise(value: string) {
  return value
    .toLowerCase()
    .replace(/[×*]/g, 'x')
    .replace(/\s+/g, '')
}

function haystack(product: Product) {
  return normalise(
    [
      product.name,
      product.colour,
      product.look,
      product.description,
      product.material ?? '',
      formatSize(product),
      formatSizeMm(product),
      ...product.pictured,
      ...product.categories.map((slug) => getCategory(slug)?.name ?? ''),
    ].join(' '),
  )
}

export function searchProducts(list: Product[], query: string) {
  const terms = query
    .toLowerCase()
    .split(/\s+(?![x×*])/)
    .map(normalise)
    .filter(Boolean)
  if (terms.length === 0) return list
  return list.filter((product) => {
    const text = haystack(product)
    return terms.every((term) => text.includes(term.replace(/cm$|mm$/, '')))
  })
}
