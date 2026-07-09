import { Link } from 'react-router-dom'
import { channels } from '../../data/channels.js'
import { IconArrow } from '../../components/layout/icons.jsx'

export default function ChannelGuide() {
  return (
    <>
      <div className="crumb">
        <Link to="/learn">Learn</Link> / Channel guide
      </div>
      <header className="page-head">
        <h1 className="page-title">Concern, complaint, or proposal?</h1>
        <p className="page-sub">
          Three channels, three different results. Conditions → concern. Conduct → complaint.
          Change → proposal. Using the right one is the difference between being heard and being
          filed away.
        </p>
      </header>

      <div className="grid-3">
        {channels.map((ch) => (
          <div key={ch.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: '1.6rem' }}>{ch.icon}</div>
            <h2 style={{ fontSize: 'var(--fs-lg)', margin: '10px 0 2px' }}>{ch.label}</h2>
            <div style={{ fontSize: 'var(--fs-xs)', fontWeight: 650, color: 'var(--ink-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 10 }}>
              {ch.tagline}
            </div>
            <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--ink-secondary)', marginBottom: 12 }}>
              {ch.definition}
            </p>

            <div style={{ fontSize: 'var(--fs-xs)', fontWeight: 700, marginBottom: 4 }}>Where it goes</div>
            <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--ink-secondary)', marginBottom: 12 }}>{ch.goesTo}</p>

            <div style={{ fontSize: 'var(--fs-xs)', fontWeight: 700, marginBottom: 6 }}>What it needs</div>
            <ul style={{ margin: '0 0 12px', paddingLeft: 18, fontSize: 'var(--fs-sm)', color: 'var(--ink-secondary)' }}>
              {ch.needs.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>

            <div className="card" style={{ background: 'var(--page)', padding: 12, marginBottom: 14 }}>
              <div style={{ fontSize: 'var(--fs-xs)', fontWeight: 700, marginBottom: 3 }}>Example</div>
              <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-secondary)', fontStyle: 'italic' }}>{ch.example}</p>
            </div>

            <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)', marginBottom: 14 }}>{ch.inApp}</p>

            <Link to={ch.route} className="btn btn-secondary btn-sm" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>
              {ch.routeLabel} <IconArrow />
            </Link>
          </div>
        ))}
      </div>
    </>
  )
}
