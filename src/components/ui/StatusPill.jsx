// Status is always icon + label, never color alone.
export default function StatusPill({ meta, small }) {
  if (!meta) return null
  return (
    <span className={`pill pill-${meta.tone}`} style={small ? { fontSize: '0.6875rem', padding: '2px 8px' } : undefined}>
      <span className="pill-dot" aria-hidden="true" />
      {meta.label}
    </span>
  )
}
