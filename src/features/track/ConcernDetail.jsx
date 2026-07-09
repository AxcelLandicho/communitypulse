import { Link, useNavigate, useParams } from 'react-router-dom'
import { concernStages, concernStatusMeta } from '../../data/concerns.js'
import { useAppState, useCurrentUser, useToast } from '../../context/AppState.jsx'
import Pipeline, { buildSteps } from '../../components/ui/Pipeline.jsx'
import StatusPill from '../../components/ui/StatusPill.jsx'
import { ConcernPinsMap } from '../../components/ui/ConcernMap.jsx'
import { formatDate } from '../../utils/format.js'

export default function ConcernDetail() {
  const { concernId } = useParams()
  const { state, dispatch } = useAppState()
  const user = useCurrentUser()
  const toast = useToast()
  const navigate = useNavigate()
  const concern = state.concerns.find((c) => c.id === concernId)

  if (!concern) {
    return (
      <div className="empty">
        Concern not found. <Link to="/track">Back to Track</Link>
      </div>
    )
  }

  const steps = buildSteps(concernStages, concernStatusMeta, concern.history, concern.status)
  const isAdmin = user.role === 'admin'
  const isOwner = concern.ownerId === user.id
  const canAdvance = isAdmin && concern.status !== 'resolved' && concern.status !== 'rejected'
  const rejection = concern.status === 'rejected' ? concern.history[concern.history.length - 1] : null

  function deleteConcern() {
    if (!window.confirm('Delete this report? It will be withdrawn from the pipeline.')) return
    dispatch({ type: 'delete-concern', id: concern.id })
    toast('Report deleted — it has been withdrawn from the pipeline.')
    navigate('/track')
  }

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
        <button className="btn btn-secondary btn-sm" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <div className="crumb" style={{ marginBottom: 0 }}>
          <Link to="/track">Track</Link> / Concern {concern.id}
        </div>
      </div>
      <header className="page-head">
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginBottom: 8 }}>
          <span className="tag">{concern.category}</span>
          <StatusPill meta={concernStatusMeta[concern.status]} />
          {isOwner && <span className="tag">Your report</span>}
        </div>
        <h1 className="page-title">{concern.title}</h1>
        <p className="page-sub">
          📍 {concern.location} · Submitted by {concern.submittedBy} on {formatDate(concern.submittedAt)}
        </p>
        {(isOwner || isAdmin) && (
          <div style={{ marginTop: 14, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="btn btn-secondary btn-sm" onClick={deleteConcern}>
              🗑 {isOwner ? 'Delete my report' : 'Delete report'}
            </button>
          </div>
        )}
      </header>

      <div className="card" style={{ marginBottom: 16 }}>
        <h2 style={{ fontSize: 'var(--fs-base)', marginBottom: 4 }}>Status pipeline</h2>
        <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)' }}>
          Submitted → Under review → In progress → Resolved. A rejection always carries an
          explanation.
        </p>
        <Pipeline steps={steps} />
        <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--hairline)', display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          {canAdvance && (
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => {
                dispatch({ type: 'advance-concern', id: concern.id })
                toast('Status advanced — acting as the responding office.')
              }}
            >
              ▶ Advance status (responding office)
            </button>
          )}
          <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)' }}>
            {isAdmin
              ? 'As the responding office, you move concerns forward; residents can only withdraw their own reports.'
              : 'Only the responding office updates a report’s status — you’ll see every step recorded here. You can withdraw your own report at any time.'}
          </span>
        </div>
      </div>

      {rejection && (
        <div className="card" style={{ background: 'var(--status-critical-wash)', borderColor: 'rgba(208,59,59,0.3)', marginBottom: 16 }}>
          <h2 style={{ fontSize: 'var(--fs-sm)', color: 'var(--status-critical-text)', marginBottom: 6 }}>
            ⛔ Rejected — with explanation ({formatDate(rejection.date)})
          </h2>
          <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--ink-secondary)' }}>{rejection.note}</p>
        </div>
      )}

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div className="card">
          <h2 style={{ fontSize: 'var(--fs-base)', marginBottom: 8 }}>Description</h2>
          <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--ink-secondary)', marginBottom: 14 }}>
            {concern.description}
          </p>
          <div
            className="photo-ph"
            style={{
              background: `linear-gradient(160deg, ${concern.photoHue} 0%, #2d3238 100%)`,
              maxWidth: 320,
            }}
          >
            Attached photo · {concern.location}
          </div>
          {concern.lat && concern.lng && (
            <div style={{ marginTop: 14 }}>
              <ConcernPinsMap concerns={[concern]} height={240} />
            </div>
          )}
        </div>

        <div className="card">
          <h2 style={{ fontSize: 'var(--fs-base)', marginBottom: 12 }}>History</h2>
          <ol style={{ margin: 0, padding: 0, listStyle: 'none' }}>
            {concern.history.map((h, i) => (
              <li
                key={i}
                style={{
                  borderLeft: '2px solid var(--accent-250)',
                  paddingLeft: 14,
                  paddingBottom: i === concern.history.length - 1 ? 0 : 16,
                }}
              >
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <StatusPill meta={concernStatusMeta[h.status]} small />
                  <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)' }}>{formatDate(h.date)}</span>
                </div>
                {h.note && (
                  <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--ink-secondary)', marginTop: 4 }}>{h.note}</p>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  )
}
