import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { concernCategories } from '../../data/concerns.js'
import { useAppState, useToast } from '../../context/AppState.jsx'
import { LocationPicker } from '../../components/ui/ConcernMap.jsx'
import { IconArrow } from '../../components/layout/icons.jsx'

const tips = [
  {
    title: 'One condition per report',
    body: 'A broken light and a blocked canal are two reports — each travels its own pipeline.',
  },
  {
    title: 'Pin the place exactly',
    body: '“Rizal St. corner Mabini, in front of the sari-sari store” gets fixed; “somewhere in Purok 2” gets filed.',
  },
  {
    title: 'Say who is affected',
    body: 'Students walking home, jeepney passengers, 30 households — impact moves queues.',
  },
  {
    title: 'Photos are evidence',
    body: 'A dated photo turns your report from a claim into a record the office must answer.',
  },
]

export default function ReportConcern() {
  const { dispatch } = useAppState()
  const toast = useToast()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    title: '',
    category: concernCategories[0],
    location: '',
    description: '',
  })
  const [pin, setPin] = useState(null) // [lat, lng] from the map picker
  const [errors, setErrors] = useState({})

  function set(k, v) {
    setForm({ ...form, [k]: v })
    if (errors[k]) setErrors({ ...errors, [k]: undefined })
  }

  function submit(e) {
    e.preventDefault()
    const errs = {}
    if (form.title.trim().length < 8) errs.title = 'Give the concern a clear, specific title (at least 8 characters).'
    if (form.location.trim().length < 4) errs.location = 'Say exactly where — street, corner, landmark.'
    if (form.description.trim().length < 30)
      errs.description = 'Describe it in at least a sentence or two — what, since when, who is affected.'
    setErrors(errs)
    if (Object.keys(errs).length) return

    dispatch({
      type: 'add-concern',
      concern: pin ? { ...form, lat: pin[0], lng: pin[1] } : form,
    })
    toast('Concern submitted — it enters the pipeline as “Submitted”.')
    navigate('/track')
  }

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <div className="crumb" style={{ marginBottom: 0 }}>
          <Link to="/track">Track</Link> / Report a concern
        </div>
      </div>
      <header className="page-head">
        <div className="page-eyebrow">The concern channel · Conditions, not complaints</div>
        <h1 className="page-title">Report a concern</h1>
        <p className="page-sub">
          A concern reports a <strong>condition</strong> — a specific thing, at a specific place,
          that needs fixing. Not sure this is the right channel? Check the{' '}
          <Link to="/learn/channels">concern vs. proposal vs. complaint guide</Link>.
        </p>
      </header>

      <form onSubmit={submit} noValidate>
        <div className="grid-2" style={{ alignItems: 'stretch' }}>
          <div className="card">
            <h2 style={{ fontSize: 'var(--fs-base)', marginBottom: 14 }}>The report</h2>
            <div className="field">
              <label className="field-label" htmlFor="c-title">What is the concern?</label>
              <input
                id="c-title"
                className="input"
                placeholder="e.g. Streetlight out at Rizal St. corner Mabini"
                value={form.title}
                onChange={(e) => set('title', e.target.value)}
              />
              {errors.title && <div className="field-error">{errors.title}</div>}
            </div>

            <div className="grid-2">
              <div className="field">
                <label className="field-label" htmlFor="c-cat">Category</label>
                <select id="c-cat" className="select" value={form.category} onChange={(e) => set('category', e.target.value)}>
                  {concernCategories.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label className="field-label" htmlFor="c-loc">Location</label>
                <input
                  id="c-loc"
                  className="input"
                  placeholder="Street, corner, or landmark"
                  value={form.location}
                  onChange={(e) => set('location', e.target.value)}
                />
                {errors.location && <div className="field-error">{errors.location}</div>}
              </div>
            </div>

            <div className="field" style={{ marginBottom: 0 }}>
              <label className="field-label" htmlFor="c-desc">Describe it</label>
              <div className="field-help">
                What is wrong, since when, and who is affected. Specific beats long.
              </div>
              <textarea
                id="c-desc"
                className="textarea"
                style={{ minHeight: 150 }}
                placeholder="e.g. The lamppost in front of the sari-sari store has been out for two weeks. The corner is completely dark by 7pm and students pass here from evening class."
                value={form.description}
                onChange={(e) => set('description', e.target.value)}
              />
              {errors.description && <div className="field-error">{errors.description}</div>}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="card">
              <h2 style={{ fontSize: 'var(--fs-base)', marginBottom: 4 }}>Pin it on the map</h2>
              <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)', marginBottom: 10 }}>
                Click the exact spot — a pinned report is a findable report.
                {pin && ` Pinned at ${pin[0]}, ${pin[1]}.`}
              </p>
              <LocationPicker value={pin} onChange={setPin} height={240} />
            </div>

            <div className="card">
              <h2 style={{ fontSize: 'var(--fs-base)', marginBottom: 10 }}>Evidence</h2>
              <div className="empty" style={{ padding: '26px 16px' }}>
                📷 Photo upload attaches here in the full build — the pilot stores a placeholder
                frame with your report.
              </div>
            </div>

            <div className="card" style={{ flex: 1 }}>
              <h2 style={{ fontSize: 'var(--fs-base)', marginBottom: 12 }}>What makes a strong report</h2>
              <dl style={{ margin: 0 }}>
                {tips.map((t) => (
                  <div className="kv" key={t.title} style={{ display: 'block' }}>
                    <dt style={{ fontWeight: 650, color: 'var(--ink)', marginBottom: 2 }}>{t.title}</dt>
                    <dd style={{ margin: 0, fontWeight: 400, textAlign: 'left', fontSize: 'var(--fs-xs)', color: 'var(--ink-secondary)' }}>
                      {t.body}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <div className="card" style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
          <button type="submit" className="btn btn-primary btn-lg">
            Submit to the pipeline <IconArrow />
          </button>
          <Link to="/track" className="btn btn-secondary btn-lg">
            Cancel
          </Link>
          <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)', marginLeft: 'auto' }}>
            Your report enters as <strong>Submitted</strong> and moves through Under review → In
            progress → Resolved.
          </span>
        </div>
      </form>
    </>
  )
}
