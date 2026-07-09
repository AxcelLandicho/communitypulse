import { useState } from 'react'
import { Link } from 'react-router-dom'
import { concernStatusMeta } from '../../data/concerns.js'
import { useAppState } from '../../context/AppState.jsx'
import StatusPill from '../../components/ui/StatusPill.jsx'
import StatTile from '../../components/ui/StatTile.jsx'
import { ConcernPinsMap } from '../../components/ui/ConcernMap.jsx'
import { formatDate } from '../../utils/format.js'
import { IconArrow } from '../../components/layout/icons.jsx'

function daysBetween(a, b) {
  return Math.max(0, Math.round((new Date(`${b}T00:00:00`) - new Date(`${a}T00:00:00`)) / 86400000))
}

export default function TrackHome() {
  const { state } = useAppState()
  const [concernView, setConcernView] = useState('list')

  const concerns = state.concerns
  const resolved = concerns.filter((c) => c.status === 'resolved')
  const open = concerns.filter((c) => !['resolved', 'rejected'].includes(c.status)).length
  const resolutionDays = resolved
    .map((c) => {
      const end = c.history.find((h) => h.status === 'resolved')?.date
      return end ? daysBetween(c.submittedAt, end) : null
    })
    .filter((d) => d !== null)
  const avgResolution =
    resolutionDays.length > 0
      ? Math.round(resolutionDays.reduce((s, d) => s + d, 0) / resolutionDays.length)
      : null

  return (
    <>
      <header className="page-head">
        <div className="page-eyebrow">Step 2 of the journey · The pipeline</div>
        <h1 className="page-title">Track — from report to resolution</h1>
      </header>

      <div className="grid-4" style={{ marginBottom: 22 }}>
        <StatTile label="Concerns reported" value={concerns.length} hint="By residents, on the record" />
        <StatTile label="Open right now" value={open} hint="Submitted · under review · in progress" />
        <StatTile
          label="Resolved"
          value={resolved.length}
          hint={avgResolution !== null ? `Average ${avgResolution} days to resolve` : 'With dated proof'}
          up={resolved.length > 0}
        />
        <StatTile
          label="Rejected — with explanation"
          value={concerns.filter((c) => c.status === 'rejected').length}
          hint="Never declined silently"
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
        <div className="seg" role="tablist" aria-label="Concern view">
          <button
            role="tab"
            aria-selected={concernView === 'list'}
            className={concernView === 'list' ? 'active' : ''}
            onClick={() => setConcernView('list')}
          >
            List
          </button>
          <button
            role="tab"
            aria-selected={concernView === 'map'}
            className={concernView === 'map' ? 'active' : ''}
            onClick={() => setConcernView('map')}
          >
            Map
          </button>
        </div>
        <Link to="/track/report" className="btn btn-primary">
          Report a concern <IconArrow />
        </Link>
      </div>

      {concernView === 'map' ? (
        <>
          <ConcernPinsMap concerns={concerns} />
          <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)', marginTop: 10 }}>
            {concerns.filter((c) => c.lat && c.lng).length} of {concerns.length} reports carry a
            map pin — click a pin to open the report. Map tiles © OpenStreetMap contributors
            (needs a connection; the list view works offline).
          </p>
        </>
      ) : (
        <div className="grid-2">
          {concerns.map((c) => (
            <Link key={c.id} to={`/track/concern/${c.id}`} className="card card-click">
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'flex-start', marginBottom: 8 }}>
                <span className="tag">{c.category}</span>
                <StatusPill meta={concernStatusMeta[c.status]} />
              </div>
              <h2 style={{ fontSize: 'var(--fs-base)', marginBottom: 4 }}>{c.title}</h2>
              <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)' }}>
                📍 {c.location} · {c.submittedBy} · {formatDate(c.submittedAt)}
              </p>
            </Link>
          ))}
        </div>
      )}
    </>
  )
}
