import { useState } from 'react'
import { Pencil, X } from 'lucide-react'
import { parseAmount } from '../lib/budget'

export default function BudgetEditor({ budget, onSave }) {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  function submit(event) {
    event.preventDefault()
    const cents = parseAmount(value)
    if (cents === null) {
      setError('Enter a positive amount with up to two decimal places.')
      return
    }
    onSave(cents)
    setOpen(false)
  }

  if (!open) return (
    <button className="button secondary" onClick={() => {
      setValue(budget === null ? '' : (budget / 100).toFixed(2))
      setError('')
      setOpen(true)
    }}><Pencil size={15} /> {budget === null ? 'Set budget' : 'Edit budget'}</button>
  )

  return (
    <form className="budget-form" onSubmit={submit}>
      <label htmlFor="budget-amount">Monthly budget (S$)</label>
      <div className="flex flex-wrap gap-2">
        <input id="budget-amount" autoFocus inputMode="decimal" value={value}
          aria-invalid={Boolean(error)} aria-describedby={error ? 'budget-error' : undefined}
          onChange={event => { setValue(event.target.value); setError('') }} />
        <button className="button primary">Save budget</button>
        <button type="button" className="button secondary" aria-label="Cancel budget edit" onClick={() => setOpen(false)}><X size={17} /></button>
      </div>
      {error && <p id="budget-error" className="error" role="alert">{error}</p>}
    </form>
  )
}
