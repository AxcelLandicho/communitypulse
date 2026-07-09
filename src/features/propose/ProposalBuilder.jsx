import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { proposalSteps, workedExample } from '../../data/proposals.js'
import { countries } from '../../data/lessons.js'
import { useAppState, useToast } from '../../context/AppState.jsx'
import { IconArrow, IconCheck } from '../../components/layout/icons.jsx'

export default function ProposalBuilder() {
  const { state, dispatch } = useAppState()
  const toast = useToast()
  const navigate = useNavigate()

  // Routing options come from the admin-managed partner organizations, scoped
  // by country so the list stays relevant (no mixed-up cross-country dropdown).
  const partners = state.partners ?? []

  // step 0..4 = the five fields; step 5 = title + routing + review
  const [step, setStep] = useState(0)
  const [fields, setFields] = useState({})
  const [title, setTitle] = useState('')
  // default the country to the user's current Learn track
  const [routeCountry, setRouteCountry] = useState(state.learnCountry ?? 'ph')
  const orgsForCountry = useMemo(
    () => partners.filter((p) => p.country === routeCountry || p.country === 'all'),
    [partners, routeCountry],
  )
  const [routedTo, setRoutedTo] = useState(orgsForCountry[0]?.name ?? '')
  const [error, setError] = useState('')

  function pickCountry(c) {
    setRouteCountry(c)
    const first = partners.find((p) => p.country === c || p.country === 'all')
    setRoutedTo(first?.name ?? '')
  }

  const isReview = step === proposalSteps.length
  const current = proposalSteps[step]

  function nextStep() {
    if (!isReview && (fields[current.key] || '').trim().length < 40) {
      setError('Give this at least a sentence or two — around 40 characters. Specific beats long, but empty persuades no one.')
      return
    }
    setError('')
    setStep(step + 1)
  }

  function submit() {
    if (title.trim().length < 8) {
      setError('Give your proposal a short, concrete title (at least 8 characters).')
      return
    }
    if (!routedTo) {
      setError('No organization to route to — pick a community that has a listed partner office.')
      return
    }
    dispatch({ type: 'add-proposal', proposal: { title: title.trim(), fields }, routedTo })
    toast('Proposal submitted — routed and now visible for community support.')
    navigate('/propose')
  }

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <div className="crumb" style={{ marginBottom: 0 }}>
          <Link to="/propose">Propose</Link> / Guided builder
        </div>
      </div>
      <header className="page-head">
        <h1 className="page-title">
          {isReview ? 'Review & submit' : `${step + 1}. ${current.title}`}
        </h1>
        {!isReview && <p className="page-sub">{current.prompt}</p>}
      </header>

      <div className="stepper" aria-label={`Step ${step + 1} of ${proposalSteps.length + 1}`}>
        {[...proposalSteps, { key: 'review' }].map((s, i) => (
          <div
            key={s.key}
            className={`stepper-seg${i < step ? ' done' : i === step ? ' current' : ''}`}
          />
        ))}
      </div>

      {!isReview ? (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div className="card">
            <div className="field" style={{ marginBottom: 10 }}>
              <label className="field-label" htmlFor={`f-${current.key}`}>{current.title}</label>
              <div className="field-help">{current.help}</div>
              <textarea
                id={`f-${current.key}`}
                className="textarea"
                style={{ minHeight: 150 }}
                placeholder={current.placeholder}
                value={fields[current.key] || ''}
                onChange={(e) => {
                  setFields({ ...fields, [current.key]: e.target.value })
                  if (error) setError('')
                }}
              />
              {error && <div className="field-error">{error}</div>}
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              {step > 0 && (
                <button className="btn btn-secondary" onClick={() => { setError(''); setStep(step - 1) }}>
                  Back
                </button>
              )}
              <button className="btn btn-primary" onClick={nextStep}>
                {step === proposalSteps.length - 1 ? 'Review' : 'Next'} <IconArrow />
              </button>
            </div>
          </div>

          <div className="card" style={{ background: 'var(--violet-wash)', borderColor: 'rgba(74,58,167,0.25)' }}>
            <div style={{ fontSize: 'var(--fs-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--violet)', marginBottom: 6 }}>
              Worked example — {workedExample.title}
            </div>
            <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--ink-secondary)', fontStyle: 'italic' }}>
              “{workedExample.fields[current.key]}”
            </p>
            <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)', marginTop: 10 }}>
              {workedExample.author} — this proposal was adopted and is now a funded project on the
              project dashboard.
            </p>
          </div>
        </div>
      ) : (
        <div style={{ maxWidth: 720 }}>
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="field">
              <label className="field-label" htmlFor="p-title">Proposal title</label>
              <input
                id="p-title"
                className="input"
                placeholder="e.g. Youth digital skills lab at the community hall"
                value={title}
                onChange={(e) => { setTitle(e.target.value); if (error) setError('') }}
              />
              {error && <div className="field-error">{error}</div>}
            </div>
            <div className="grid-2">
              <div className="field">
                <label className="field-label" htmlFor="p-country">Country / community</label>
                <div className="field-help">Choose your community first — the office list narrows to it.</div>
                <select id="p-country" className="select" value={routeCountry} onChange={(e) => pickCountry(e.target.value)}>
                  {countries.map((c) => (
                    <option key={c.id} value={c.id}>{c.flag} {c.label}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label className="field-label" htmlFor="p-route">Route to a partner organization</label>
                <div className="field-help">Recognized bodies for the selected community.</div>
                <select id="p-route" className="select" value={routedTo} onChange={(e) => setRoutedTo(e.target.value)}>
                  {orgsForCountry.length === 0 ? (
                    <option value="">No organizations listed for this community yet</option>
                  ) : (
                    orgsForCountry.map((o) => (
                      <option key={o.id} value={o.name}>{o.name}{o.country === 'all' ? ' · cross-region' : ''}</option>
                    ))
                  )}
                </select>
              </div>
            </div>
          </div>

          {proposalSteps.map((s, i) => (
            <div key={s.key} className="card" style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, marginBottom: 6 }}>
                <h2 style={{ fontSize: 'var(--fs-sm)' }}>
                  {i + 1}. {s.title}
                </h2>
                <button className="btn btn-ghost btn-sm" onClick={() => { setError(''); setStep(i) }}>
                  Edit
                </button>
              </div>
              <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--ink-secondary)' }}>{fields[s.key]}</p>
            </div>
          ))}

          <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
            <button className="btn btn-primary btn-lg" onClick={submit}>
              <IconCheck /> Submit proposal
            </button>
            <button className="btn btn-secondary btn-lg" onClick={() => setStep(step - 1)}>
              Back
            </button>
          </div>
        </div>
      )}
    </>
  )
}
