export default function Meter({ value, max, good = false, ariaLabel }) {
  const pct = max ? Math.min(100, Math.round((value / max) * 100)) : 0
  return (
    <div
      className={`meter${good ? ' good' : ''}`}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-label={ariaLabel}
    >
      <div className="meter-fill" style={{ width: `${pct}%`, minWidth: value > 0 ? undefined : 0 }} />
    </div>
  )
}
