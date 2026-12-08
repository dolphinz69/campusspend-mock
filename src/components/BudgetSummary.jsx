import { ArrowUpRight, Gauge, Wallet } from 'lucide-react'
import { money, percent } from '../lib/budget'

export default function BudgetSummary({ summary }) {
  const { spent, remaining, utilisation, budget } = summary
  const tone = utilisation > 100 ? 'danger' : utilisation >= 80 ? 'caution' : 'healthy'
  return (
    <section aria-label="Budget summary" className="summary-grid">
      <article className="card metric">
        <div className="metric-heading"><span className="icon-tile"><ArrowUpRight size={19} /></span><h2>Total spending</h2></div>
        <p className="metric-value">{money(spent)}</p>
        <p className="muted">{summary.expenses.length} {summary.expenses.length === 1 ? 'expense' : 'expenses'} this month</p>
      </article>
      <article className="card metric">
        <div className="metric-heading"><span className="icon-tile green"><Wallet size={19} /></span><h2>Remaining budget</h2></div>
        <p className={`metric-value ${remaining < 0 ? 'danger' : ''}`}>{remaining === null ? '—' : money(remaining)}</p>
        <p className="muted">{budget === null ? 'Set a monthly budget to get started' : `Of your ${money(budget)} monthly budget`}</p>
      </article>
      <article className="card metric">
        <div className="metric-heading"><span className="icon-tile amber"><Gauge size={19} /></span><h2>Budget utilisation</h2></div>
        <p className={`metric-value ${utilisation >= 80 ? tone : ''}`}>{utilisation === null ? '—' : percent(utilisation)}</p>
        {utilisation === null ? <p className="muted">Set a budget to track utilisation</p> :
          <div className={`progress ${tone}`} aria-hidden="true"><span style={{ width: `${Math.min(utilisation, 100)}%` }} /></div>}
      </article>
    </section>
  )
}
