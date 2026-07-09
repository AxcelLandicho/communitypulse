import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { proposalStatusMeta, proposalSteps } from '../../data/proposals.js'
import { useAppState, useCurrentUser, useToast } from '../../context/AppState.jsx'
import Pipeline, { buildSteps } from '../../components/ui/Pipeline.jsx'
import StatusPill from '../../components/ui/StatusPill.jsx'
import { formatDate } from '../../utils/format.js'
import { IconArrow } from '../../components/layout/icons.jsx'

const proposalStages = ['submitted', 'under-review', 'endorsed', 'adopted']

export default function ProposalDetail() {
  const { proposalId } = useParams()
  const { state, dispatch } = useAppState()
  const user = useCurrentUser()
  const toast = useToast()
  const navigate = useNavigate()
  const [responseDraft, setResponseDraft] = useState('')
  const [showResponseForm, setShowResponseForm] = useState(false)
  const proposal = state.proposals.find((p) => p.id === proposalId)

  if (!proposal) {
    return (
      <div className="empty">
        Proposal not found. <Link to="/propose">Back to Propose</Link>
      </div>
    )
  }

  const steps = buildSteps(
    proposalStages,
    proposalStatusMeta,
    proposal.history,
    proposal.status,
    'not-adopted',
  )
  const supported = (state.progress[state.currentUserId]?.supported ?? []).includes(proposal.id)
  const isAdmin = user.role === 'admin'
  const stageIdx = proposalStages.indexOf(proposal.status)
  const nextStage = stageIdx > -1 ? proposalStages[stageIdx + 1] : undefined
  const rejection =
    proposal.status === 'not-adopted' ? proposal.history[proposal.history.length - 1] : null

  function advance() {
    let outcome
    if (nextStage === 'adopted') {
      outcome =
        window.prompt(
          'Adopting this proposal — add an outcome note (funding, implementing office):',
          'Adopted and funded by the deciding body.',
        ) ?? undefined
    }
    dispatch({ type: 'advance-proposal', id: proposal.id, outcome })
    toast(`Proposal moved to ${proposalStatusMeta[nextStage].label.toLowerCase()}.`)
  }

  function reject() {
    const note = window.prompt(
      'A proposal is never declined without an explanation. Why is it not being adopted?',
    )
    if (!note || note.trim().length < 10) {
      toast('Not recorded — an explanation of at least 10 characters is required.')
      return
    }
    dispatch({ type: 'reject-proposal', id: proposal.id, note: note.trim() })
    toast('Marked not adopted — with the explanation on record.')
  }

  return (
    <>
      <div className="crumb no-print">
        <Link to="/propose">Propose</Link> / Proposal
      </div>
      <header className="page-head">
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginBottom: 8 }}>
          <StatusPill meta={proposalStatusMeta[proposal.status]} />
          <span className="tag">▲ {proposal.supports} supports</span>
        </div>
        <h1 className="page-title">{proposal.title}</h1>
        <p className="page-sub">
          {proposal.author} · submitted {formatDate(proposal.submittedAt)} · routed to{' '}
          {proposal.routedTo}
        </p>
        <div className="no-print" style={{ marginTop: 14, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button
            className="btn btn-primary"
            onClick={() => {
              dispatch({ type: 'toggle-support', id: proposal.id })
              toast(supported ? 'Support withdrawn.' : 'Support added — community backing helps proposals get seen.')
            }}
          >
            {supported ? '✓ Supported — click to unsupport' : '▲ Support this proposal'}
          </button>
          {proposal.linkedProjectId && (
            <Link to={`/propose/project/${proposal.linkedProjectId}`} className="btn btn-secondary">
              View the funded project <IconArrow />
            </Link>
          )}
          {(proposal.ownerId === user.id || user.role === 'admin') && (
            <button
              className="btn btn-secondary"
              onClick={() => {
                if (window.confirm('Delete this proposal? This cannot be undone.')) {
                  dispatch({ type: 'delete-proposal', id: proposal.id })
                  toast('Proposal deleted.')
                  navigate('/propose')
                }
              }}
            >
              🗑 Delete {proposal.ownerId === user.id ? 'my proposal' : 'proposal'}
            </button>
          )}
          <button className="btn btn-secondary" onClick={() => window.print()}>
            ⤓ Export PDF
          </button>
        </div>
      </header>

      <div className="card" style={{ marginBottom: 16 }}>
        <h2 style={{ fontSize: 'var(--fs-base)', marginBottom: 4 }}>Status</h2>
        <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)' }}>
          The same pipeline logic you learned in Track — submitted, reviewed, endorsed to the
          deciding body, adopted.
        </p>
        <Pipeline steps={steps} />
        <div className="no-print" style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--hairline)', display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          {isAdmin && nextStage && (
            <>
              <button className="btn btn-secondary btn-sm" onClick={advance}>
                ▶ Advance to {proposalStatusMeta[nextStage].label.toLowerCase()}
              </button>
              <button className="btn btn-secondary btn-sm" onClick={reject}>
                Mark not adopted…
              </button>
            </>
          )}
          <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)' }}>
            {isAdmin
              ? 'As the deciding body, you move proposals forward — a decline always carries an explanation.'
              : 'Only the deciding body moves a proposal forward — every step lands in your notifications.'}
          </span>
        </div>
      </div>

      {rejection?.note && (
        <div className="card" style={{ background: 'var(--status-critical-wash)', borderColor: 'rgba(208,59,59,0.3)', marginBottom: 16 }}>
          <h2 style={{ fontSize: 'var(--fs-sm)', color: 'var(--status-critical-text)', marginBottom: 6 }}>
            Not adopted — with explanation ({formatDate(rejection.date)})
          </h2>
          <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--ink-secondary)' }}>{rejection.note}</p>
        </div>
      )}

      {proposal.officialResponse && (
        <div className="card official-response" style={{ marginBottom: 16 }}>
          <div className="official-response-head">
            <h2 style={{ fontSize: 'var(--fs-sm)' }}>Official response</h2>
            <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)' }}>
              {proposal.officialResponse.by} · {formatDate(proposal.officialResponse.date)}
            </span>
          </div>
          <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--ink-secondary)' }}>
            {proposal.officialResponse.text}
          </p>
        </div>
      )}

      {isAdmin && (
        <div className="card no-print" style={{ marginBottom: 16 }}>
          {!showResponseForm ? (
            <button className="btn btn-secondary btn-sm" onClick={() => { setShowResponseForm(true); setResponseDraft(proposal.officialResponse?.text ?? '') }}>
              ✎ {proposal.officialResponse ? 'Edit the official response' : 'Post an official response'}
            </button>
          ) : (
            <>
              <div className="field" style={{ marginBottom: 10 }}>
                <label className="field-label" htmlFor="or-text">
                  Official response from {proposal.routedTo}
                </label>
                <div className="field-help">
                  A formal written reply the proposer and every supporter will see — the written-answer
                  contract, in both directions.
                </div>
                <textarea
                  id="or-text"
                  className="textarea"
                  value={responseDraft}
                  onChange={(e) => setResponseDraft(e.target.value)}
                  placeholder="e.g. The committee reviewed this proposal on … and recommends …"
                />
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button
                  className="btn btn-primary btn-sm"
                  disabled={responseDraft.trim().length < 20}
                  onClick={() => {
                    dispatch({ type: 'respond-proposal', id: proposal.id, text: responseDraft.trim() })
                    setShowResponseForm(false)
                    toast('Official response posted — the proposer and supporters are notified.')
                  }}
                >
                  Post response
                </button>
                <button className="btn btn-secondary btn-sm" onClick={() => setShowResponseForm(false)}>
                  Cancel
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {proposal.outcome && (
        <div className="card" style={{ background: 'var(--status-good-wash)', borderColor: 'rgba(12,163,12,0.3)', marginBottom: 16 }}>
          <h2 style={{ fontSize: 'var(--fs-sm)', color: 'var(--status-good-text)', marginBottom: 6 }}>
            Outcome
          </h2>
          <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--ink-secondary)' }}>{proposal.outcome}</p>
        </div>
      )}

      <h2 className="section-title" style={{ marginTop: 24 }}>The proposal</h2>
      <div className="grid-2">
        {proposalSteps.map((s, i) => (
          <div key={s.key} className="card" style={i === 0 ? { gridColumn: '1 / -1' } : undefined}>
            <div style={{ fontSize: 'var(--fs-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--violet)', marginBottom: 6 }}>
              {i + 1}. {s.title}
            </div>
            <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--ink-secondary)' }}>
              {proposal.fields[s.key]}
            </p>
          </div>
        ))}
      </div>
    </>
  )
}
