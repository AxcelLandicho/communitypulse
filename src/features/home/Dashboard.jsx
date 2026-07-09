import { Link } from 'react-router-dom'
import { useAppState, useCurrentUser, useT } from '../../context/AppState.jsx'
import { countries } from '../../data/lessons.js'
import { getLessons, getTrackProgress } from '../../utils/lessons.js'
import { proposalStatusMeta } from '../../data/proposals.js'
import { concernStatusMeta } from '../../data/concerns.js'
import StatusPill from '../../components/ui/StatusPill.jsx'
import Meter from '../../components/ui/Meter.jsx'
import SDGBand from '../../components/ui/SDGBand.jsx'
import { formatDate } from '../../utils/format.js'
import {
  IconArrow,
  IconLearn,
  IconTrack,
  IconPropose,
  IconExchange,
} from '../../components/layout/icons.jsx'

// The digital-literacy gap — the problem CommunityPulse exists to close.
// Compiled from UNESCO / ITU / UNICEF youth digital-skills estimates for the
// pitch; swap in pilot-region survey data when available.
const gapStats = [
  { label: 'Youth (15–24) who use the internet', value: 79 },
  { label: 'Schools that teach practical digital skills', value: 39 },
  { label: 'Youth with basic digital skills (low/middle-income countries)', value: 34 },
  { label: 'Youth who feel they can influence local decisions', value: 24 },
]

const quickActions = [
  { to: '/learn', icon: IconLearn, label: 'Continue learning' },
  { to: '/track/report', icon: IconTrack, label: 'Report a concern' },
  { to: '/propose/new', icon: IconPropose, label: 'Start a proposal' },
  { to: '/exchange', icon: IconExchange, label: 'Open the exchange' },
]

export default function Dashboard() {
  const { state, dispatch } = useAppState()
  const t = useT()
  const user = useCurrentUser()

  const lessonList = getLessons(state)
  const myProposals = state.proposals.filter((p) => p.ownerId === user.id)
  const myConcerns = state.concerns.filter((c) => c.ownerId === user.id)
  const supportedCount = (state.progress[user.id]?.supported ?? []).length
  const communityProposals = state.proposals.filter((p) => p.ownerId !== user.id).slice(0, 3)

  const tracks = countries.map((c) => {
    const t = getTrackProgress(state, c.id)
    return { ...c, done: t.completed.filter((id) => lessonList.some((l) => l.id === id)).length }
  })
  const totalDone = tracks.reduce((s, t) => s + t.done, 0)

  const today = new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <>
      <header className="page-head page-head-plain">
        <div className="dash-greeting">
          <div>
            <div className="page-eyebrow">{t('dash.eyebrow')}</div>
            <h1 className="page-title">{t('dash.greeting')}, {user.name.split(' ')[0]}.</h1>
            <p className="page-sub">
              {user.role === 'admin'
                ? 'You oversee the whole portal — curriculum, accounts, and the community boards.'
                : 'Every lesson passed, concern filed, and proposal backed counts.'}
            </p>
          </div>
          <div className="dash-date">{today}</div>
        </div>

        <div className="dash-actions">
          {quickActions.map((a) => (
            <Link key={a.to} to={a.to} className="btn btn-secondary btn-sm">
              <a.icon /> {a.label}
            </Link>
          ))}
          <Link to="/adopt" className="btn btn-secondary btn-sm">
            Adopt this to your community
          </Link>
          <button className="btn btn-secondary btn-sm" onClick={() => dispatch({ type: 'replay-tour' })}>
            Replay the tour
          </button>
        </div>
      </header>

      <div className="ledger" role="group" aria-label="Your activity summary">
        <div className="ledger-cell">
          <div className="ledger-label">Lessons passed</div>
          <div className="ledger-value">{totalDone}</div>
          <div className="ledger-hint">
            {tracks.map((t) => `${t.label.split(' ')[0]} ${t.done}/${lessonList.length}`).join(' · ')}
          </div>
        </div>
        <div className="ledger-cell">
          <div className="ledger-label">My proposals</div>
          <div className="ledger-value">{myProposals.length}</div>
          <div className="ledger-hint">Visible to the whole community</div>
        </div>
        <div className="ledger-cell">
          <div className="ledger-label">My concerns</div>
          <div className="ledger-value">{myConcerns.length}</div>
          <div className="ledger-hint">In the Track pipeline</div>
        </div>
        <div className="ledger-cell">
          <div className="ledger-label">Proposals I support</div>
          <div className="ledger-value">{supportedCount}</div>
          <div className="ledger-hint">Community backing counts</div>
        </div>
      </div>

      <h2 className="section-title">Why this matters</h2>
      <div className="gap-band">
        <div className="gap-hero">
          <div className="gap-hero-number">
            61<small>%</small>
          </div>
          <p style={{ fontWeight: 650, marginTop: 8 }}>
            of youth aged 10–24 are not learning digital skills in school
          </p>
          <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)', marginTop: 8 }}>
            Digital and civic literacy travel together — CommunityPulse teaches both at once, using
            your own community as the classroom.
          </p>
        </div>

        <div className="gap-chart">
          <h3 style={{ fontSize: 'var(--fs-base)', marginBottom: 2 }}>The gap in numbers</h3>
          <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)', marginBottom: 14 }}>
            Share of young people, in percent
          </p>
          {gapStats.map((s) => (
            <div className="gap-row" key={s.label} title={`${s.label}: ${s.value}%`}>
              <span className="gap-label">{s.label}</span>
              <span className="gap-track" role="img" aria-label={`${s.label}: ${s.value} percent`}>
                <span className="gap-fill" style={{ width: `${s.value}%`, display: 'block' }} />
              </span>
              <span className="gap-val">{s.value}%</span>
            </div>
          ))}
          <details className="gap-table">
            <summary>View as table</summary>
            <table className="data-table" style={{ marginTop: 8 }}>
              <thead>
                <tr>
                  <th>Measure</th>
                  <th style={{ textAlign: 'right' }}>Share</th>
                </tr>
              </thead>
              <tbody>
                {gapStats.map((s) => (
                  <tr key={s.label}>
                    <td>{s.label}</td>
                    <td className="num">{s.value}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
          <p className="gap-source">
            Compiled from UNESCO · ITU · UNICEF youth digital-skills estimates, for pilot framing.
          </p>
        </div>
      </div>

      <h2 className="section-title">Aligned with the Global Goals</h2>
      <p className="section-sub">
        CommunityPulse contributes to four UN Sustainable Development Goals.
      </p>
      <SDGBand />

      <h2 className="section-title">Your learning tracks</h2>
      <div className="grid-2">
        {tracks.map((t) => (
          <div key={t.id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, marginBottom: 8 }}>
              <h3 style={{ fontSize: 'var(--fs-base)' }}>{t.label}</h3>
              <span className="tag">
                {t.done} / {lessonList.length} lessons
              </span>
            </div>
            <Meter
              value={t.done}
              max={lessonList.length}
              good={t.done === lessonList.length}
              ariaLabel={`${t.done} of ${lessonList.length} lessons completed on the ${t.label} track`}
            />
            <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)', margin: '10px 0 12px' }}>
              {t.done === lessonList.length
                ? 'Track complete — Civic Foundations earned. Try the other track to compare systems.'
                : t.done === 0
                  ? `Learn through ${t.label}'s own institutions, from first principles.`
                  : 'Each track has its own completion — pass every checkpoint to finish it.'}
            </p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <Link to="/learn" className="btn btn-ghost btn-sm">
                {t.done === 0 ? 'Start this track' : 'Continue'} <IconArrow />
              </Link>
              {t.done === lessonList.length && lessonList.length > 0 && (
                <Link to={`/certificate/${t.id}`} className="btn btn-secondary btn-sm">
                  View certificate
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ marginTop: 8 }}>
        <div>
          <h2 className="section-title">My proposals</h2>
          {myProposals.length === 0 ? (
            <div className="empty">
              Nothing yet — the guided builder turns your idea into a structured proposal.{' '}
              <Link to="/propose/new">Start one</Link>.
            </div>
          ) : (
            <div className="card list-card">
              {myProposals.map((p) => (
                <Link key={p.id} to={`/propose/${p.id}`} className="list-row">
                  <div className="list-row-top">
                    <span className="list-row-title">{p.title}</span>
                    <StatusPill meta={proposalStatusMeta[p.status]} small />
                  </div>
                  <div className="list-row-meta">
                    {formatDate(p.submittedAt)} · {p.supports} supporting · {p.routedTo}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="section-title">My concerns</h2>
          {myConcerns.length === 0 ? (
            <div className="empty">
              Seen something that needs fixing? <Link to="/track/report">Report a concern</Link> and
              watch it move through the pipeline.
            </div>
          ) : (
            <div className="card list-card">
              {myConcerns.map((c) => (
                <Link key={c.id} to={`/track/concern/${c.id}`} className="list-row">
                  <div className="list-row-top">
                    <span className="list-row-title">{c.title}</span>
                    <StatusPill meta={concernStatusMeta[c.status]} small />
                  </div>
                  <div className="list-row-meta">
                    {c.location} · {c.category} · {formatDate(c.submittedAt)}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {communityProposals.length > 0 && (
        <>
          <h2 className="section-title">From the community</h2>
          <div className="card list-card">
            {communityProposals.map((p) => (
              <Link key={p.id} to={`/propose/${p.id}`} className="list-row">
                <div className="list-row-top">
                  <span className="list-row-title">{p.title}</span>
                  <StatusPill meta={proposalStatusMeta[p.status]} small />
                </div>
                <div className="list-row-meta">
                  {p.author} · {p.supports} supporting
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </>
  )
}
