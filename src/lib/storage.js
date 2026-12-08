import { categories, validDate } from './budget.js'

export const storageKey = 'campusspend-v1'
const empty = () => ({ budgets: {}, expenses: [] })
const validAmount = value => Number.isSafeInteger(value) && value > 0

export function loadData(storage) {
  try {
    const raw = (storage ?? globalThis.localStorage).getItem(storageKey)
    if (raw === null) return { data: empty(), error: '' }
    const data = JSON.parse(raw)
    if (!data?.budgets || typeof data.budgets !== 'object' || Array.isArray(data.budgets) ||
        !Array.isArray(data.expenses)) throw new Error('Invalid storage structure')
    const budgets = Object.entries(data.budgets).filter(([month, amount]) =>
      validDate(month + '-01') && validAmount(amount))
    const seen = new Set()
    const expenses = data.expenses.filter(expense => {
      if (!(expense && typeof expense.id === 'string' && !seen.has(expense.id) &&
          typeof expense.description === 'string' && expense.description.trim() &&
          validAmount(expense.amount) && validDate(expense.date) &&
          categories.some(category => category.name === expense.category))) return false
      seen.add(expense.id)
      return true
    })
    const skipped = budgets.length !== Object.keys(data.budgets).length || expenses.length !== data.expenses.length
    return {
      data: { budgets: Object.fromEntries(budgets), expenses },
      error: skipped ? 'Some saved entries could not be read. Valid entries are shown below.' : '',
    }
  } catch {
    return { data: empty(), error: 'Saved data could not be loaded in this browser.' }
  }
}

export function saveData(data, storage) {
  try {
    (storage ?? globalThis.localStorage).setItem(storageKey, JSON.stringify(data))
    return ''
  } catch {
    return 'Changes could not be saved. Keep this page open to avoid losing your edits.'
  }
}
