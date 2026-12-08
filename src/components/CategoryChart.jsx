import { ChartPie } from 'lucide-react'
import { Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { money, percent } from '../lib/budget'

export default function CategoryChart({ summary }) {
  const data = summary.distribution.filter(category => category.amount > 0).map(category => ({ ...category, fill: category.color }))
  return (
    <section className="card panel" aria-labelledby="breakdown-heading">
      <h2 id="breakdown-heading">Spending breakdown</h2>
      <p className="muted">Where your money went this month</p>
      {data.length === 0 ? (
        <div className="chart-empty">
          <div className="empty-ring"><ChartPie size={28} aria-hidden="true" /></div>
          <div><strong>No spending to chart</strong><p className="muted">Add an expense to see your category breakdown.</p></div>
        </div>
      ) : (
        <div className="chart-layout">
          <div className="chart-wrap">
            <div className="chart-centre" aria-hidden="true"><span>Total spent</span><strong>{money(summary.spent)}</strong></div>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data} dataKey="amount" nameKey="name" innerRadius="68%" outerRadius="94%" paddingAngle={data.length > 1 ? 3 : 0} stroke="none" isAnimationActive={false} />
                <Tooltip formatter={(value, name) => [`${money(value)} · ${percent(value / summary.spent * 100)}`, name]} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="chart-legend" aria-label="Category distribution">
            {data.map(category => <li key={category.name}><span><i className="dot" style={{ backgroundColor: category.color }} />{category.name}</span><strong>{money(category.amount)}</strong><span className="muted">{percent(category.share)}</span></li>)}
          </ul>
        </div>
      )}
    </section>
  )
}
