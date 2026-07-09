import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { projectStatusMeta } from '../../data/projects.js'
import { useAppState, useCurrentUser, useToast } from '../../context/AppState.jsx'
import BudgetBar from '../../components/ui/BudgetBar.jsx'
import StatusPill from '../../components/ui/StatusPill.jsx'
import PhotoStrip from '../../components/ui/PhotoStrip.jsx'
import { formatDate, formatMoney, percent } from '../../utils/format.js'
import { IconExternal } from '../../components/layout/icons.jsx'

export default function ProjectDetail() {
  const { projectId } = useParams()
  const navigate = useNavigate()
  const { state, dispatch } = useAppState()
  const user = useCurrentUser()
  const toast = useToast()
  const project = state.projects.find((p) => p.id === projectId)
  const isAdmin = user.role === 'admin'

  const [spentDraft, setSpentDraft] = useState('')
  const [updateDraft, setUpdateDraft] = useState('')

  if (!project) {
    return (
      <div className="empty">
        Project not found. <Link to="/propose">Back to Propose</Link>
      </div>
    )
  }

  const pct = percent(project.spent, project.budget)

  return (
    <>
      <div className="no-print" style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
        <button className="btn btn-secondary btn-sm" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <div className="crumb" style={{ marginBottom: 0 }}>
          <Link to="/propose">Propose</Link> / Funded project
        </div>
        <button className="btn btn-secondary btn-sm" style={{ marginLeft: 'auto' }} onClick={() => window.print()}>
          ⤓ Export PDF
        </button>
      </div>
      <header className="page-head">
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginBottom: 8 }}>
          <span className="tag">{project.category}</span>
          <StatusPill meta={projectStatusMeta[project.status]} />
        </div>
        <h1 className="page-title">{project.name}</h1>
        <p className="page-sub">{project.description}</p>
      </header>

      {isAdmin && (
        <div className="card no-print" style={{ marginBottom: 16 }}>
          <h2 style={{ fontSize: 'var(--fs-base)', marginBottom: 4 }}>
            Manage this project (implementing office)
          </h2>
          <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)', marginBottom: 14 }}>
            Status, spending, and progress updates posted here are what residents track.
          </p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'flex-end' }}>
            <div className="field" style={{ marginBottom: 0, minWidth: 170 }}>
              <label className="field-label" htmlFor="pj-status">Status</label>
              <select
                id="pj-status"
                className="select"
                value={project.status}
                onChange={(e) => {
                  dispatch({ type: 'update-project', id: project.id, patch: { status: e.target.value } })
                  toast(`Project marked ${projectStatusMeta[e.target.value].label.toLowerCase()}.`)
                }}
              >
                {Object.entries(projectStatusMeta).map(([key, m]) => (
                  <option key={key} value={key}>{m.label}</option>
                ))}
              </select>
            </div>
            <div className="field" style={{ marginBottom: 0, minWidth: 170 }}>
              <label className="field-label" htmlFor="pj-spent">Spent to date ({project.currency})</label>
              <input
                id="pj-spent"
                className="input"
                type="number"
                min="0"
                placeholder={String(project.spent)}
                value={spentDraft}
                onChange={(e) => setSpentDraft(e.target.value)}
              />
            </div>
            <button
              className="btn btn-secondary"
              disabled={spentDraft === '' || Number(spentDraft) < 0}
              onClick={() => {
                dispatch({ type: 'update-project', id: project.id, patch: { spent: Number(spentDraft) } })
                setSpentDraft('')
                toast('Spending figure updated.')
              }}
            >
              Save spending
            </button>
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
            <input
              className="input"
              style={{ flex: 1, minWidth: 240 }}
              placeholder="Post a progress update residents will see…"
              value={updateDraft}
              onChange={(e) => setUpdateDraft(e.target.value)}
            />
            <button
              className="btn btn-primary"
              disabled={updateDraft.trim().length < 10}
              onClick={() => {
                dispatch({ type: 'add-project-update', id: project.id, note: updateDraft.trim() })
                setUpdateDraft('')
                toast('Progress update posted.')
              }}
            >
              Post update
            </button>
          </div>
        </div>
      )}

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <h2 style={{ fontSize: 'var(--fs-base)', marginBottom: 10 }}>Budget vs. spent</h2>
            <BudgetBar budget={project.budget} spent={project.spent} currency={project.currency} />
            <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)', marginTop: 10 }}>
              {pct}% of the allocation has been used.{' '}
              {project.status === 'completed'
                ? 'Project closed — compare the final figure against what was promised.'
                : 'Watch how this moves against the timeline — a big gap either way is a fair question for the next assembly.'}
            </p>
          </div>

          <div className="card" style={{ marginBottom: 16 }}>
            <h2 style={{ fontSize: 'var(--fs-base)', marginBottom: 6 }}>Project facts</h2>
            <dl style={{ margin: 0 }}>
              <div className="kv">
                <dt>Posted by</dt>
                <dd>{project.office}</dd>
              </div>
              <div className="kv">
                <dt>Timeline</dt>
                <dd>
                  {formatDate(project.start)} → {formatDate(project.end)}
                </dd>
              </div>
              <div className="kv">
                <dt>Allocated</dt>
                <dd>{formatMoney(project.budget, project.currency)}</dd>
              </div>
              <div className="kv">
                <dt>Spent to date</dt>
                <dd>{formatMoney(project.spent, project.currency)}</dd>
              </div>
              <div className="kv">
                <dt>Target beneficiaries</dt>
                <dd style={{ fontWeight: 500, maxWidth: '32ch' }}>{project.beneficiaries}</dd>
              </div>
            </dl>
          </div>

          <div className="card" style={{ background: 'var(--accent-wash)', borderColor: 'var(--accent-250)' }}>
            <h2 style={{ fontSize: 'var(--fs-sm)', marginBottom: 4 }}>Verify this yourself</h2>
            <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-secondary)', marginBottom: 10 }}>
              Trust is a link, not a promise. This project traces to a public document:
            </p>
            <a href={project.source.url} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
              {project.source.label} <IconExternal />
            </a>
          </div>
        </div>

        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <h2 style={{ fontSize: 'var(--fs-base)' }}>Evidence — before, during, after</h2>
            <PhotoStrip photos={project.photos} />
            <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)', marginTop: 10 }}>
              The three-photo sequence is the cheapest accountability technology there is — the
              pilot posts placeholders; officials upload real, dated photos.
            </p>
          </div>

          <div className="card">
            <h2 style={{ fontSize: 'var(--fs-base)', marginBottom: 12 }}>Progress updates</h2>
            <ol style={{ margin: 0, padding: 0, listStyle: 'none' }}>
              {project.updates.map((u, i) => (
                <li
                  key={i}
                  style={{
                    borderLeft: '2px solid var(--accent-250)',
                    paddingLeft: 14,
                    paddingBottom: i === project.updates.length - 1 ? 0 : 16,
                    position: 'relative',
                  }}
                >
                  <div style={{ fontSize: 'var(--fs-xs)', fontWeight: 650, color: 'var(--accent-strong)' }}>
                    {formatDate(u.date)}
                  </div>
                  <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--ink-secondary)' }}>{u.note}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </>
  )
}
