import { Link } from 'react-router-dom'
import { useAppState, useCurrentUser } from '../../context/AppState.jsx'
import { countries } from '../../data/lessons.js'
import { getLessons } from '../../utils/lessons.js'
import { formatCompact, formatDate, todayISO } from '../../utils/format.js'
import { PulseMark, Wordmark } from '../../components/layout/icons.jsx'

function daysBetween(a, b) {
  return Math.max(0, Math.round((new Date(`${b}T00:00:00`) - new Date(`${a}T00:00:00`)) / 86400000))
}

export default function ImpactReport() {
  const { state } = useAppState()
  const user = useCurrentUser()

  const lessonList = getLessons(state)
  const residents = state.users.filter((u) => u.role !== 'admin')

  // Learn
  let completions = 0
  let certificates = 0
  for (const uid of Object.keys(state.progress)) {
    for (const c of countries) {
      const done = (state.progress[uid][c.id]?.completed ?? []).filter((id) =>
        lessonList.some((l) => l.id === id),
      ).length
      completions += done
      if (lessonList.length > 0 && done === lessonList.length) certificates += 1
    }
  }

  // Track
  const resolved = state.concerns.filter((c) => c.status === 'resolved')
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
  const explained = state.concerns.filter((c) => c.status === 'rejected').length
  const totalBudget = state.projects.reduce((s, p) => s + p.budget, 0)
  const totalSpent = state.projects.reduce((s, p) => s + p.spent, 0)

  // Propose
  const adopted = state.proposals.filter((p) => p.status === 'adopted').length
  const totalSupports = state.proposals.reduce((s, p) => s + p.supports, 0)
  const responses = state.proposals.filter((p) => p.officialResponse).length

  // Exchange
  const comments = state.exchange.reduce((s, e) => s + (e.comments?.length ?? 0), 0)
  const hearts = state.exchange.reduce((s, e) => s + (e.heartedBy?.length ?? 0), 0)
  const communities = new Set(state.exchange.map((e) => e.community)).size

  const concernBands = [
    { label: 'Submitted', n: state.concerns.filter((c) => c.status === 'submitted').length },
    { label: 'Under review', n: state.concerns.filter((c) => c.status === 'under-review').length },
    { label: 'In progress', n: state.concerns.filter((c) => c.status === 'in-progress').length },
    { label: 'Resolved', n: resolved.length },
    { label: 'Rejected — with explanation', n: explained },
  ]
  const maxBand = Math.max(1, ...concernBands.map((b) => b.n))

  const measures = [
    { m: 'Youth completing the Learn module', v: `${certificates} track completion${certificates === 1 ? '' : 's'} · ${completions} lessons passed` },
    { m: 'Concerns reported and resolved', v: `${state.concerns.length} reported · ${resolved.length} resolved${avgResolution !== null ? ` · avg ${avgResolution} days to resolve` : ''}` },
    { m: 'Local projects tracked', v: `${state.projects.length} projects · ${formatCompact(totalSpent)} of ${formatCompact(totalBudget)} verified spending` },
    { m: 'Proposals generated through the builder', v: `${state.proposals.length} proposals · ${adopted} adopted & funded · ${responses} official response${responses === 1 ? '' : 's'}` },
    { m: 'Europe–Asia exchange entries contributed', v: `${state.exchange.length} practices from ${communities} communities` },
    { m: 'Reported shift in confidence to engage local government', v: 'Collected via pre/post pilot survey — reported at end of pilot' },
  ]

  return (
    <div className="theme-home">
      <header className="topbar no-print">
        <div className="topbar-inner">
          <Link to="/" className="topbar-brand">
            <PulseMark size={32} />
            <div>
              <div className="topbar-brand-name"><Wordmark /></div>
              <div className="topbar-brand-tag">Civic Transparency Portal</div>
            </div>
          </Link>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 10 }}>
            <button className="btn btn-secondary" onClick={() => window.print()}>
              🖨 Print report
            </button>
            <Link to={user ? '/dashboard' : '/'} className="btn btn-primary">
              {user ? 'Back to dashboard' : 'Sign in'}
            </Link>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="main-inner" style={{ maxWidth: 900 }}>
          <header className="page-head page-head-center">
            <div className="page-eyebrow">Public impact report · Auto-generated from live portal data</div>
            <h1 className="page-title">What this community can count</h1>
            <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)', marginTop: 10 }}>
              San Isidro Community pilot · issued {formatDate(todayISO())} · every figure below is
              produced by the portal itself, not reported by hand
            </p>
          </header>

          <div className="ledger">
            <div className="ledger-cell">
              <div className="ledger-label">Lessons passed</div>
              <div className="ledger-value">{completions}</div>
              <div className="ledger-hint">{certificates} full track completions · {residents.length} resident account{residents.length === 1 ? '' : 's'}</div>
            </div>
            <div className="ledger-cell">
              <div className="ledger-label">Concerns</div>
              <div className="ledger-value">{state.concerns.length}</div>
              <div className="ledger-hint">
                {resolved.length} resolved{avgResolution !== null ? ` · avg ${avgResolution} days` : ''}
              </div>
            </div>
            <div className="ledger-cell">
              <div className="ledger-label">Verified spending</div>
              <div className="ledger-value">{formatCompact(totalSpent)}</div>
              <div className="ledger-hint">of {formatCompact(totalBudget)} allocated · {state.projects.length} projects</div>
            </div>
            <div className="ledger-cell">
              <div className="ledger-label">Proposals</div>
              <div className="ledger-value">{state.proposals.length}</div>
              <div className="ledger-hint">{adopted} adopted & funded · {totalSupports} supports</div>
            </div>
          </div>

          <h2 className="section-title">The concern pipeline, right now</h2>
          <div className="card">
            {concernBands.map((b) => (
              <div className="gap-row" key={b.label}>
                <span className="gap-label">{b.label}</span>
                <span className="gap-track" role="img" aria-label={`${b.label}: ${b.n}`}>
                  <span className="gap-fill" style={{ width: `${(b.n / maxBand) * 100}%`, display: 'block', minWidth: b.n > 0 ? 4 : 0 }} />
                </span>
                <span className="gap-val">{b.n}</span>
              </div>
            ))}
            <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)', marginTop: 12 }}>
              Every rejection carries a written explanation; every resolution is dated — the pipeline
              is the audit trail.
            </p>
          </div>

          <h2 className="section-title">Success measures</h2>
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Measure (as committed in the project design)</th>
                  <th>Current standing</th>
                </tr>
              </thead>
              <tbody>
                {measures.map((row) => (
                  <tr key={row.m}>
                    <td style={{ fontWeight: 600, width: '46%' }}>{row.m}</td>
                    <td style={{ color: 'var(--ink-secondary)' }}>{row.v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="section-title">Exchange activity</h2>
          <div className="grid-4">
            <div className="stat-tile" style={{ borderTop: '1px solid var(--hairline)' }}>
              <div className="stat-label">Practices shared</div>
              <div className="stat-value">{state.exchange.length}</div>
            </div>
            <div className="stat-tile" style={{ borderTop: '1px solid var(--hairline)' }}>
              <div className="stat-label">Communities</div>
              <div className="stat-value">{communities}</div>
            </div>
            <div className="stat-tile" style={{ borderTop: '1px solid var(--hairline)' }}>
              <div className="stat-label">Comments</div>
              <div className="stat-value">{comments}</div>
            </div>
            <div className="stat-tile" style={{ borderTop: '1px solid var(--hairline)' }}>
              <div className="stat-label">Hearts</div>
              <div className="stat-value">{hearts}</div>
            </div>
          </div>

          <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)', margin: '28px 0 40px', borderTop: '1px dashed var(--baseline)', paddingTop: 14 }}>
            Methodology: figures are computed directly from portal records — lesson checkpoints
            passed, concern pipeline histories, project appropriations and posted spending,
            proposal decisions, and exchange-board activity. Confidence shift is the one measure
            collected outside the portal, via the pilot's pre/post survey.
          </p>
        </div>
      </main>

      <footer className="footer no-print">
        CommunityPulse — from voters to contributors. Learn · Track · Propose, with the
        Europe–Asia Exchange woven through.
      </footer>
    </div>
  )
}
