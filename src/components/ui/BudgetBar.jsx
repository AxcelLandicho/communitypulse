import { formatMoney, percent } from '../../utils/format.js'

// Budget-vs-spent as a severity meter: the fill color follows how far the
// project is through its allocation, and the unfilled track is a lighter
// step of the same color. The exact % is always labeled in text, so color
// never carries the value alone.
//   < 40%  → early   (serious orange: little of the money has moved)
//   40–74% → underway (warning amber)
//   ≥ 75%  → near complete (good green)
//   > 100% → over budget (critical red)
export function utilizationBand(pct, over) {
  if (over) return 'over'
  if (pct >= 75) return 'high'
  if (pct >= 40) return 'mid'
  return 'low'
}

export default function BudgetBar({ budget, spent, currency = '₱', compactLabels = false }) {
  const pct = percent(spent, budget)
  const over = spent > budget
  const band = utilizationBand(pct, over)
  return (
    <div className={`budget-bar ${band}`}>
      <div className="budget-bar-labels">
        <span>
          Spent <strong>{formatMoney(spent, currency)}</strong>
          {!compactLabels && <> · {pct}%</>}
        </span>
        <span>
          Allocated <strong>{formatMoney(budget, currency)}</strong>
        </span>
      </div>
      <div
        className="budget-track"
        role="img"
        aria-label={`Spent ${formatMoney(spent, currency)} of ${formatMoney(budget, currency)} allocated (${pct}%)`}
      >
        <div className="budget-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
