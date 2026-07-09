export default function StatTile({ label, value, hint, up }) {
  return (
    <div className="stat-tile">
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      {hint && <div className={`stat-hint${up ? ' up' : ''}`}>{hint}</div>}
    </div>
  )
}
