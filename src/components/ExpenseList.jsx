import { ReceiptText, Trash2 } from 'lucide-react'
import { categories, money } from '../lib/budget'

const formatDate = new Intl.DateTimeFormat('en-SG', { day: 'numeric', month: 'short', timeZone: 'UTC' })

export default function ExpenseList({ expenses, onDelete }) {
  return (
    <section className="card panel" aria-labelledby="activity-heading">
      <div className="panel-heading"><h2 id="activity-heading">Recent expenses</h2><span className="muted">{expenses.length} {expenses.length === 1 ? 'entry' : 'entries'}</span></div>
      {expenses.length === 0 ? <div className="empty"><ReceiptText size={26} /><p>No expenses this month</p><span>Expenses will appear here as you add them.</span></div> :
        <ul className="expense-list">
          {expenses.map(expense => (
            <li key={expense.id}>
              <span className="expense-icon" aria-hidden="true"><ReceiptText size={17} /></span>
              <div className="expense-description">
                <strong>{expense.description}</strong>
                <span><i className="dot" style={{ backgroundColor: categories.find(category => category.name === expense.category).color }} />{expense.category} · <time dateTime={expense.date}>{formatDate.format(new Date(expense.date + 'T00:00:00Z'))}</time></span>
              </div>
              <strong>{money(expense.amount)}</strong>
              <button className="delete-button" aria-label={`Delete ${expense.description}`} onClick={() => onDelete(expense.id)}><Trash2 size={17} /></button>
            </li>
          ))}
        </ul>}
    </section>
  )
}
