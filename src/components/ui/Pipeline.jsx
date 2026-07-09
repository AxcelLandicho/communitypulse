import { formatDate } from '../../utils/format.js'

// Visual status pipeline. `steps` is an ordered array of
// { label, date?, state: 'done' | 'current' | 'rejected' | 'todo' }.
export default function Pipeline({ steps }) {
  return (
    <div className="pipeline">
      {steps.map((s, i) => (
        <div
          key={i}
          className={`pipeline-step${s.state === 'done' ? ' done' : ''}${s.state === 'current' ? ' current' : ''}${s.state === 'rejected' ? ' rejected' : ''}`}
        >
          <span className="pipeline-node" aria-hidden="true" />
          <div className="pipeline-label">{s.label}</div>
          {s.date && <div className="pipeline-date">{formatDate(s.date)}</div>}
        </div>
      ))}
    </div>
  )
}

// Helper: build pipeline steps from an ordered stage list + a history array
// of { status, date }. Rejection replaces the remaining path with one node.
export function buildSteps(stages, statusMeta, history, currentStatus, rejectedKey = 'rejected') {
  const reached = Object.fromEntries(history.map((h) => [h.status, h.date]))
  const rejected = currentStatus === rejectedKey

  if (rejected) {
    const reachedStages = stages.filter((key) => reached[key] !== undefined)
    return [
      ...reachedStages.map((key) => ({
        label: statusMeta[key].label,
        date: reached[key],
        state: 'done',
      })),
      {
        label: 'Rejected',
        date: reached[rejectedKey],
        state: 'rejected',
      },
    ]
  }

  const currentIdx = stages.indexOf(currentStatus)
  return stages.map((key, i) => ({
    label: statusMeta[key].label,
    date: reached[key],
    state: i < currentIdx ? 'done' : i === currentIdx ? (key === stages[stages.length - 1] ? 'done' : 'current') : 'todo',
  }))
}
