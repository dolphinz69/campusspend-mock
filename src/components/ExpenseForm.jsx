import { useState } from 'react'
import { Plus } from 'lucide-react'
import { categories, parseAmount, validDate } from '../lib/budget'

export default function ExpenseForm({ today, month, onAdd }) {
  const initial = { description: '', amount: '', category: 'Food', date: month === today.slice(0, 7) ? today : month + '-01' }
  const [fields, setFields] = useState(initial)
  const [errors, setErrors] = useState({})
  const [feedback, setFeedback] = useState('')

  function submit(event) {
    event.preventDefault()
    const description = fields.description.trim()
    const amount = parseAmount(fields.amount)
    const next = {}
    if (!description) next.description = 'Enter an expense description.'
    if (amount === null) next.amount = 'Enter a positive amount with up to two decimal places.'
    if (!validDate(fields.date) || fields.date > today) next.date = 'Choose a valid date on or before today.'
    setErrors(next)
    if (Object.keys(next).length) {
      setFeedback('')
      event.currentTarget.elements.namedItem(Object.keys(next)[0])?.focus()
      return
    }
    onAdd({ id: crypto.randomUUID(), description, amount, category: fields.category, date: fields.date })
    setFields({ ...initial, category: fields.category, date: fields.date })
    setFeedback('Expense added.')
  }

  function control(name) {
    return {
      name, id: 'expense-' + name, value: fields[name],
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? name + '-error' : undefined,
      onChange: event => {
        setFields({ ...fields, [name]: event.target.value })
        setErrors({ ...errors, [name]: '' })
        setFeedback('')
      },
    }
  }

  return (
    <section className="card panel" aria-labelledby="add-heading">
      <h2 id="add-heading">Add an expense</h2>
      <form className="expense-form" onSubmit={submit} noValidate>
        <div>
          <label htmlFor="expense-description">Description</label>
          <input {...control('description')} placeholder="e.g. Lunch on campus" maxLength={100} required />
          {errors.description && <p className="error" id="description-error">{errors.description}</p>}
        </div>
        <div>
          <label htmlFor="expense-amount">Amount (S$)</label>
          <input {...control('amount')} inputMode="decimal" placeholder="0.00" required />
          {errors.amount && <p className="error" id="amount-error">{errors.amount}</p>}
        </div>
        <div>
          <label htmlFor="expense-category">Category</label>
          <select {...control('category')}>{categories.map(({ name }) => <option key={name}>{name}</option>)}</select>
        </div>
        <div>
          <label htmlFor="expense-date">Date</label>
          <input {...control('date')} type="date" max={today} required />
          {errors.date && <p className="error" id="date-error">{errors.date}</p>}
        </div>
        <button className="button primary"><Plus size={18} /> Add expense</button>
      </form>
      <p className={feedback ? 'form-feedback' : 'sr-only'} role="status">{feedback}</p>
    </section>
  )
}
