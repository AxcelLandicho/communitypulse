export function formatMoney(amount, currency = '₱') {
  return `${currency}${amount.toLocaleString('en-PH')}`
}

export function formatCompact(amount, currency = '₱') {
  if (amount >= 1_000_000) return `${currency}${(amount / 1_000_000).toFixed(1)}M`
  if (amount >= 1_000) return `${currency}${Math.round(amount / 1_000)}K`
  return `${currency}${amount}`
}

export function formatDate(iso) {
  if (!iso) return ''
  const d = new Date(`${iso}T00:00:00`)
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function percent(part, whole) {
  if (!whole) return 0
  return Math.min(100, Math.round((part / whole) * 100))
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10)
}

export function initials(name) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}
