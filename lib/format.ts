const kesFormatter = new Intl.NumberFormat('en-KE', {
  maximumFractionDigits: 0,
})

export function formatKES(amount: number) {
  return `KES ${kesFormatter.format(Math.round(amount))}`
}

export function formatArea(m2: number) {
  return `${m2.toFixed(2).replace(/\.?0+$/, '')} m²`
}
