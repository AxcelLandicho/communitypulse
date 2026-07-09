import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAppState, useCurrentUser } from '../../context/AppState.jsx'
import { proposalStatusMeta, proposalSteps } from '../../data/proposals.js'
import { projectStatusMeta } from '../../data/projects.js'
import StatusPill from '../../components/ui/StatusPill.jsx'
import StatTile from '../../components/ui/StatTile.jsx'
import BudgetBar from '../../components/ui/BudgetBar.jsx'
import { formatCompact, formatDate } from '../../utils/format.js'
import { IconArrow, IconCheck } from '../../components/layout/icons.jsx'

export default function ProposeHome() {
  const { state } = useAppState()
  const user = useCurrentUser()
  const [tab, setTab] = useState('all')

  const supportedIds = state.progress[user.id]?.supported ?? []
  const supported = state.proposals.filter((p) => supportedIds.includes(p.id))
  const adopted = state.proposals.filter((p) => p.status === 'adopted')
  const active = state.proposals.filter((p) => p.status !== 'adopted')

  const projects = state.projects
  const totalBudget = projects.reduce((s, p) => s + p.budget, 0)
  const totalSpent = projects.reduce((s, p) => s + p.spent, 0)

  return (
    <>
      <header className="page-head page-head-split">
        <div>
          <div className="page-eyebrow">Step 3 of the journey · The builder console</div>
          <h1 className="page-title">Propose — the capability payoff</h1>
          <div style={{ marginTop: 16 }}>
            <Link to="/propose/new" className="btn btn-primary btn-lg">
              Start the guided builder <IconArrow />
            </Link>
          </div>
        </div>
        <ol className="builder-steps" aria-label="The five parts of a proposal">
          {proposalSteps.map((s, i) => (
            <li key={s.key}>
              <span className="builder-step-num">{i + 1}</span> {s.title}
            </li>
          ))}
        </ol>
      </header>

      <div className="tabs" role="tablist" style={{ marginTop: 28 }}>
        <button
          role="tab"
          aria-selected={tab === 'all'}
          className={`tab${tab === 'all' ? ' active' : ''}`}
          onClick={() => setTab('all')}
        >
          Community proposals
        </button>
        <button
          role="tab"
          aria-selected={tab === 'projects'}
          className={`tab${tab === 'projects' ? ' active' : ''}`}
          onClick={() => setTab('projects')}
        >
          Project dashboard ({projects.length})
        </button>
        <button
          role="tab"
          aria-selected={tab === 'supported'}
          className={`tab${tab === 'supported' ? ' active' : ''}`}
          onClick={() => setTab('supported')}
        >
          Supported by me ({supported.length})
        </button>
      </div>

      {tab === 'projects' ? (
        <>
          <div className="grid-4" style={{ marginBottom: 18 }}>
            <StatTile label="Funded projects" value={projects.length} hint="Where adopted proposals go" />
            <StatTile label="Total allocated" value={formatCompact(totalBudget)} hint="Across all projects" />
            <StatTile
              label="Spent so far"
              value={formatCompact(totalSpent)}
              hint={`${Math.round((totalSpent / totalBudget) * 100)}% of allocations`}
            />
            <StatTile
              label="Completed"
              value={projects.filter((p) => p.status === 'completed').length}
              hint="Delivered and closed"
              up={projects.some((p) => p.status === 'completed')}
            />
          </div>
          <div className="bar-legend" aria-hidden="true">
            <span><i style={{ background: 'var(--status-serious)' }} /> Below 40% of budget used</span>
            <span><i style={{ background: 'var(--status-warning)' }} /> 40–74% underway</span>
            <span><i style={{ background: 'var(--status-good)' }} /> 75%+ near complete</span>
            <span><i style={{ background: 'var(--status-critical)' }} /> Over budget</span>
          </div>
          <div style={{ display: 'grid', gap: 16 }}>
            {projects.map((p) => (
              <Link key={p.id} to={`/propose/project/${p.id}`} className="card card-click">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'flex-start', marginBottom: 8 }}>
                  <span className="tag">{p.category}</span>
                  <StatusPill meta={projectStatusMeta[p.status]} />
                </div>
                <h3 style={{ fontSize: 'var(--fs-md)', marginBottom: 4 }}>{p.name}</h3>
                <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)', marginBottom: 12 }}>
                  {p.office} · {formatDate(p.start)} → {formatDate(p.end)}
                </p>
                <BudgetBar budget={p.budget} spent={p.spent} currency={p.currency} />
              </Link>
            ))}
          </div>
        </>
      ) : tab === 'supported' ? (
        supported.length === 0 ? (
          <div className="empty">
            You haven’t supported a proposal yet — open one from the community list and back it.
          </div>
        ) : (
          <div className="grid-2">
            {supported.map((p) => (
              <Link key={p.id} to={`/propose/${p.id}`} className="card card-click">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, marginBottom: 8 }}>
                  <StatusPill meta={proposalStatusMeta[p.status]} />
                  <span className="tag">▲ {p.supports} supports</span>
                </div>
                <h3 style={{ fontSize: 'var(--fs-md)', marginBottom: 4 }}>{p.title}</h3>
                <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)' }}>
                  {p.author} · {formatDate(p.submittedAt)} · routed to {p.routedTo}
                </p>
              </Link>
            ))}
          </div>
        )
      ) : (
        <>
          <div className="grid-2">
            {active.map((p) => (
              <Link key={p.id} to={`/propose/${p.id}`} className="card card-click">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, marginBottom: 8 }}>
                  <StatusPill meta={proposalStatusMeta[p.status]} />
                  <span className="tag">▲ {p.supports} supports</span>
                </div>
                <h3 style={{ fontSize: 'var(--fs-md)', marginBottom: 4 }}>{p.title}</h3>
                <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)' }}>
                  {p.author} · {formatDate(p.submittedAt)} · routed to {p.routedTo}
                </p>
              </Link>
            ))}
          </div>

          <h2 className="section-title">Adopted & implemented</h2>
          <div className="grid-2">
            {adopted.map((p) => (
              <Link key={p.id} to={`/propose/${p.id}`} className="card card-click" style={{ borderColor: 'rgba(12,163,12,0.35)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, marginBottom: 8 }}>
                  <StatusPill meta={proposalStatusMeta[p.status]} />
                  <span className="tag">▲ {p.supports} supports</span>
                </div>
                <h3 style={{ fontSize: 'var(--fs-md)', marginBottom: 4 }}>{p.title}</h3>
                <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--ink-secondary)', marginBottom: 8 }}>{p.outcome}</p>
                <span style={{ fontSize: 'var(--fs-xs)', fontWeight: 650, color: 'var(--status-good-text)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <IconCheck /> From proposal to funded project
                </span>
              </Link>
            ))}
          </div>
        </>
      )}
    </>
  )
}
