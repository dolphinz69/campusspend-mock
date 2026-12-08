import { useState } from 'react'
import { CalendarDays, GraduationCap, ShieldCheck } from 'lucide-react'
import BudgetEditor from './components/BudgetEditor'
import BudgetSummary from './components/BudgetSummary'
import CategoryChart from './components/CategoryChart'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import SpendingInsights from './components/SpendingInsights'
import { localDate, summarize, validDate } from './lib/budget'
import { loadData, saveData } from './lib/storage'

export default function App() {
  const [loaded] = useState(loadData)
  const [data, setData] = useState(loaded.data)
  const [saveError, setSaveError] = useState('')
  const [announcement, setAnnouncement] = useState('')
  const today = localDate()
  const currentMonth = today.slice(0, 7)
  const [month, setMonth] = useState(currentMonth)
  const summary = summarize(data, month, today)
  const monthLabel = new Intl.DateTimeFormat('en-SG', { month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(month + '-01T00:00:00Z'))

  function update(next, message) {
    setData(next)
    setSaveError(saveData(next))
    setAnnouncement(message)
  }

  return (
    <>
      <header className="site-header">
        <div className="shell header-inner">
          <div className="brand"><span><GraduationCap size={23} aria-hidden="true" /></span>CampusSpend</div>
          <div className="month-control"><CalendarDays size={16} aria-hidden="true" /><input aria-label="Dashboard month" type="month" value={month} max={currentMonth} onChange={event => {
            const selected = event.target.value
            if (validDate(selected + '-01') && selected <= currentMonth) setMonth(selected)
          }} /></div>
        </div>
      </header>
      <main className="shell dashboard">
        <div className="page-heading">
          <div><p className="eyebrow">{monthLabel}</p><h1>Spending dashboard</h1><p className="subheading">Track your expenses and make your monthly allowance go further.</p></div>
          <BudgetEditor key={month} budget={summary.budget} onSave={amount => update({
            ...data, budgets: { ...data.budgets, [month]: amount },
          }, 'Monthly budget updated.')} />
        </div>
        {(saveError || loaded.error) && <p className="warning caution" role="alert">{saveError || loaded.error}</p>}
        <p className="sr-only" role="status">{announcement}</p>
        <BudgetSummary summary={summary} />
        <ExpenseForm key={month} today={today} month={month} onAdd={expense => {
          update({ ...data, expenses: [...data.expenses, expense] }, '')
          setMonth(expense.date.slice(0, 7))
        }} />
        <div className="analysis-grid">
          <CategoryChart summary={summary} />
          <SpendingInsights summary={summary} />
        </div>
        <ExpenseList expenses={summary.expenses} onDelete={id => update({
          ...data, expenses: data.expenses.filter(expense => expense.id !== id),
        }, 'Expense deleted.')} />
      </main>
      <footer className="shell site-footer"><ShieldCheck size={16} aria-hidden="true" /> Your spending data is stored in this browser.</footer>
    </>
  )
}
