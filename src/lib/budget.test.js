import test from 'node:test'
import assert from 'node:assert/strict'
import { localDate, money, parseAmount, summarize, validDate } from './budget.js'
import { loadData, saveData, storageKey } from './storage.js'

const month = '2024-02'
const today = '2024-02-09'
const initial = {
  budgets: { [month]: 50000 },
  expenses: [
    { id: '1', description: 'Lunch', amount: 5000, category: 'Food', date: today },
    { id: '2', description: 'Bus fares', amount: 2000, category: 'Transport', date: today },
    { id: '3', description: 'Cinema', amount: 3000, category: 'Entertainment', date: today },
  ],
}

test('acceptance scenario calculates totals and category shares before and after deletion', () => {
  const first = summarize(initial, month, today)
  assert.deepEqual([first.spent, first.remaining, first.utilisation], [10000, 40000, 20])
  assert.deepEqual(first.distribution.map(item => item.share), [50, 20, 30, 0, 0])
  assert.equal(first.top.name, 'Food')
  const next = summarize({ ...initial, expenses: initial.expenses.filter(item => item.id !== '2') }, month, today)
  assert.deepEqual([next.spent, next.remaining, next.utilisation], [8000, 42000, 16])
  assert.equal(next.distribution[1].share, 0)
})

test('valid amounts have exact cents and the expected currency label', () => {
  assert.equal(parseAmount(' 0.10 ') + parseAmount('0.2'), 30)
  assert.equal(money(10000), 'S$100.00')
  for (const invalid of ['', '0', '-1', '1.001', '1e2', 'Infinity']) assert.equal(parseAmount(invalid), null)
})

test('empty month and unset budget avoid invalid percentages and forecasts', () => {
  const summary = summarize({ budgets: {}, expenses: [] }, month, today)
  assert.deepEqual([summary.spent, summary.remaining, summary.utilisation, summary.daily, summary.forecast, summary.top], [0, null, null, null, null, null])
})

test('calendar dates and selected month boundaries', () => {
  assert.equal(validDate('2024-02-29'), true)
  assert.equal(validDate('2025-02-29'), false)
  assert.equal(validDate('2024-02-30'), false)
  assert.equal(localDate(new Date(2024, 1, 1, 0, 1)), '2024-02-01')
  const january = summarize({ ...initial, expenses: [...initial.expenses, { ...initial.expenses[0], date: '2024-01-31' }] }, '2024-01', today)
  assert.equal(january.spent, 5000)
  assert.equal(january.forecast, null)
  assert.equal(january.daily, null)
})

test('daily allowance, forecast and warnings account for leap years and overspending', () => {
  const first = summarize(initial, month, '2024-02-09')
  assert.deepEqual([first.days, first.daysLeft, first.daily, first.forecast], [29, 21, 1904, 32222])
  const dayOne = summarize({ ...initial, expenses: initial.expenses.map(expense => ({ ...expense, date: '2024-02-01' })) }, month, '2024-02-01')
  assert.equal(dayOne.forecast, 290000)
  assert.equal(dayOne.projectedOverage, 240000)
  const exact = summarize({ ...initial, budgets: { [month]: 10000 } }, month, '2024-02-29')
  assert.deepEqual([exact.daysLeft, exact.forecast, exact.remaining, exact.utilisation], [1, 10000, 0, 100])
  const over = summarize({ ...initial, budgets: { [month]: 8000 } }, month, '2024-02-29')
  assert.deepEqual([over.forecast, over.daily, over.remaining, over.utilisation, over.projectedOverage], [10000, 0, -2000, 125, 2000])
})

test('storage round-trip preserves a budget and expenses after deletion', () => {
  const map = new Map()
  const storage = { getItem: key => map.get(key) ?? null, setItem: (key, value) => map.set(key, value) }
  const saved = { ...initial, expenses: initial.expenses.filter(expense => expense.id !== '2') }
  assert.equal(saveData(initial, storage), '')
  assert.equal(saveData(saved, storage), '')
  assert.deepEqual(loadData(storage), { data: saved, error: '' })
  map.set(storageKey, JSON.stringify({ ...saved, expenses: [...saved.expenses, null, saved.expenses[0]] }))
  assert.deepEqual(loadData(storage).data, saved)
  assert.match(loadData(storage).error, /Some saved entries/)
  map.set(storageKey, '{')
  assert.match(loadData(storage).error, /could not be loaded/)
  assert.match(saveData(saved, { setItem() { throw Error('quota') } }), /could not be saved/)
})
