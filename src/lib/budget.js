export const categories = [
  { name: 'Food', color: '#5942ca' },
  { name: 'Transport', color: '#07857b' },
  { name: 'Entertainment', color: '#c15084' },
  { name: 'Shopping', color: '#b87715' },
  { name: 'Other', color: '#64748b' },
]

const currency = new Intl.NumberFormat('en-SG', {
  style: 'currency', currency: 'SGD', currencyDisplay: 'narrowSymbol',
})

export function money(cents) {
  return currency.format(cents / 100).replace(/(?<!S)\$/, 'S$')
}

export function percent(value) {
  return new Intl.NumberFormat('en-SG', { maximumFractionDigits: 1 }).format(value) + '%'
}

export function parseAmount(value) {
  const trimmed = value.trim()
  if (!/^\d{1,7}(?:\.\d{1,2})?$/.test(trimmed)) return null
  const [units, fraction = ''] = trimmed.split('.')
  const cents = Number(units) * 100 + Number(fraction.padEnd(2, '0'))
  return cents > 0 ? cents : null
}

export function localDate(date = new Date()) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part, index) => String(part).padStart(index === 0 ? 4 : 2, '0')).join('-')
}

export function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = new Date(value + 'T00:00:00Z')
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
}

export function summarize(data, month, today) {
  const expenses = data.expenses.filter(expense => expense.date.startsWith(month + '-'))
    .sort((a, b) => b.date.localeCompare(a.date))
  const totals = new Map(categories.map(({ name }) => [name, 0]))
  for (const expense of expenses) totals.set(expense.category, totals.get(expense.category) + expense.amount)
  const spent = expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const budget = data.budgets[month] ?? null
  const remaining = budget === null ? null : budget - spent
  const utilisation = budget === null ? null : spent / budget * 100
  const distribution = categories.map(category => ({
    ...category, amount: totals.get(category.name),
    share: spent ? totals.get(category.name) / spent * 100 : 0,
  }))
  const top = spent ? [...distribution].sort((a, b) => b.amount - a.amount)[0] : null
  const [year, monthNumber, elapsed] = today.split('-').map(Number)
  const days = new Date(year, monthNumber, 0).getDate()
  const current = month === today.slice(0, 7)
  const daysLeft = current ? days - elapsed + 1 : null
  const daily = current && budget !== null ? Math.max(0, Math.floor(remaining / daysLeft)) : null
  const forecast = current && spent > 0 ? Math.round(spent / elapsed * days) : null
  const projectedOverage = forecast !== null && budget !== null ? Math.max(0, forecast - budget) : 0
  return { expenses, spent, budget, remaining, utilisation, distribution, top, days, elapsed, daysLeft, daily, forecast, projectedOverage }
}
