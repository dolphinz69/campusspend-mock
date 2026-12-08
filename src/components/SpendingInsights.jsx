import { Lightbulb, TrendingUp, TriangleAlert } from 'lucide-react'
import { money, percent } from '../lib/budget'

export default function SpendingInsights({ summary }) {
  const { top, utilisation, remaining, daily, forecast, daysLeft, elapsed, days, projectedOverage } = summary
  let advice = 'Log your first expense to get a recommendation based on your spending.'
  if (top) {
    advice = `${top.name} is your largest category at ${money(top.amount)} (${percent(top.share)} of spending). `
    if (utilisation === null) advice += 'Set a budget to put that spending in context.'
    else if (utilisation >= 80) advice += `Review any upcoming ${top.name.toLowerCase()} purchases before spending more.`
    else advice += 'If you want to save more, start by reviewing purchases in this category.'
  }

  let warning = ''
  if (remaining < 0) warning = `You are ${money(-remaining)} over budget.`
  else if (remaining === 0) warning = 'You have used your full monthly budget.'
  else if (projectedOverage > 0) warning = `At this pace, you could finish ${money(projectedOverage)} over budget.`
  else if (utilisation >= 80) warning = `You have used ${percent(utilisation)} of your monthly budget.`

  return (
    <section className="card panel insights" aria-labelledby="insight-heading">
      <div className="flex items-center gap-3"><span className="icon-tile"><Lightbulb size={19} /></span><h2 id="insight-heading">Spending insights</h2></div>
      <p className="insight-copy">{advice}</p>
      {warning && <div className={`warning ${remaining < 0 ? 'danger' : 'caution'}`}><TriangleAlert size={18} /><strong>{warning}</strong></div>}
      {daysLeft !== null && <>
        <dl className="forecast-grid">
          <div><dt>Daily allowance</dt><dd>{daily === null ? '—' : money(daily)}</dd><p>{daily === null ? 'Set a budget first' : `${daysLeft} ${daysLeft === 1 ? 'day' : 'days'} left, including today`}</p></div>
          <div><dt>Month-end forecast</dt><dd>{forecast === null ? '—' : money(forecast)}</dd><p>{forecast === null ? 'Add an expense first' : 'At your current spending pace'}</p></div>
        </dl>
        <details><summary><TrendingUp size={15} /> How these figures are calculated</summary>
          <p>Daily allowance divides your remaining budget by the days left, including today. It rounds down to the nearest cent and stays at S$0 when your budget runs out.</p>
          <p>The forecast divides spending so far by the {elapsed} elapsed calendar days, including today, and multiplies by {days} days in the month. It assumes the same average pace through month-end. An early purchase or a one-off expense can shift the estimate.</p>
        </details>
      </>}
    </section>
  )
}
