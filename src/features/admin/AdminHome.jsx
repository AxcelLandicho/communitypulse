import { useState } from 'react'
import { useAppState, useCurrentUser, useToast } from '../../context/AppState.jsx'
import { getLessons } from '../../utils/lessons.js'
import { downloadCSV } from '../../utils/csv.js'
import { countries } from '../../data/lessons.js'
import StatTile from '../../components/ui/StatTile.jsx'
import { formatDate } from '../../utils/format.js'

const countryLabel = (id) =>
  id === 'all' ? 'Cross-region' : (countries.find((c) => c.id === id)?.label ?? id)

const emptyLessonForm = {
  title: '',
  summary: '',
  minutes: 3,
  sectionHeading: '',
  sectionBody: '',
  question: '',
  optionA: '',
  optionB: '',
  optionC: '',
  optionD: '',
  answer: 0,
  explain: '',
}

export default function AdminHome() {
  const { state, dispatch } = useAppState()
  const me = useCurrentUser()
  const toast = useToast()

  const lessons = getLessons(state)
  const [userForm, setUserForm] = useState({ name: '', email: '', password: '', role: 'user' })
  const [lessonForm, setLessonForm] = useState(emptyLessonForm)
  const [partnerForm, setPartnerForm] = useState({ name: '', kind: 'Local government', country: 'ph' })
  const [error, setError] = useState('')

  const flaggedPosts = state.exchange.filter((x) => (x.flags?.length ?? 0) > 0)

  function addPartner(e) {
    e.preventDefault()
    if (partnerForm.name.trim().length < 4) {
      setError('Give the organization a full, recognizable name.')
      return
    }
    dispatch({ type: 'add-partner', name: partnerForm.name.trim(), kind: partnerForm.kind, country: partnerForm.country })
    setPartnerForm({ name: '', kind: 'Local government', country: 'ph' })
    setError('')
    toast('Partner organization added.')
  }

  function addUser(e) {
    e.preventDefault()
    const email = userForm.email.trim().toLowerCase()
    if (userForm.name.trim().length < 2 || !/^\S+@\S+\.\S+$/.test(email) || userForm.password.length < 6) {
      setError('Account needs a name, a valid email, and a password of 6+ characters.')
      return
    }
    if (state.users.some((u) => u.email === email)) {
      setError('An account with that email already exists.')
      return
    }
    dispatch({ type: 'admin-add-user', ...userForm, email })
    setUserForm({ name: '', email: '', password: '', role: 'user' })
    setError('')
    toast('Account created.')
  }

  function addLesson(e) {
    e.preventDefault()
    const f = lessonForm
    if (
      f.title.trim().length < 6 ||
      f.summary.trim().length < 10 ||
      f.sectionHeading.trim().length < 4 ||
      f.sectionBody.trim().length < 40 ||
      f.question.trim().length < 8 ||
      [f.optionA, f.optionB, f.optionC, f.optionD].some((o) => o.trim().length < 1)
    ) {
      setError('Fill in every lesson field — title, summary, one section, and a full quiz question.')
      return
    }
    const variant = {
      sections: [{ heading: f.sectionHeading.trim(), body: f.sectionBody.trim() }],
      takeaway: f.summary.trim(),
      quiz: [
        {
          q: f.question.trim(),
          options: [f.optionA, f.optionB, f.optionC, f.optionD].map((o) => o.trim()),
          answer: Number(f.answer),
          explain: f.explain.trim() || 'Review the lesson section above for the reasoning.',
        },
      ],
    }
    const lesson = {
      id: `custom-${Date.now()}`,
      order: Math.max(...lessons.map((l) => l.order), 0) + 1,
      title: f.title.trim(),
      minutes: Number(f.minutes) || 3,
      summary: f.summary.trim(),
      custom: true,
      variants: { ph: variant, sg: variant, ba: variant },
    }
    dispatch({ type: 'admin-add-lesson', lesson })
    setLessonForm(emptyLessonForm)
    setError('')
    toast(`Lesson ${lesson.order} published to both country tracks.`)
  }

  return (
    <>
      <header className="page-head">
        <div className="page-eyebrow">Administrator console</div>
        <h1 className="page-title">Manage the portal</h1>
        <p className="page-sub">
          Signed in as {me.name}. Admins curate the curriculum, manage accounts, and moderate the
          exchange board — the pilot's version of the partner-municipality role.
        </p>
      </header>

      <div className="grid-4">
        <StatTile label="Accounts" value={state.users.length} hint={`${state.users.filter((u) => u.role === 'admin').length} admin`} />
        <StatTile label="Lessons live" value={lessons.length} hint={`${state.customLessons.length} added by admin`} />
        <StatTile label="Exchange posts" value={state.exchange.length} hint="Moderated here" />
        <StatTile label="Concerns in pipeline" value={state.concerns.length} hint="Managed in Track" />
      </div>

      <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap', alignItems: 'center' }}>
        <span style={{ fontSize: 'var(--fs-xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-muted)' }}>
          Data export
        </span>
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => {
            downloadCSV(
              'communitypulse-concerns.csv',
              ['ID', 'Title', 'Category', 'Location', 'Status', 'Submitted by', 'Submitted', 'Last update'],
              state.concerns.map((c) => [
                c.id,
                c.title,
                c.category,
                c.location,
                c.status,
                c.submittedBy,
                c.submittedAt,
                c.history[c.history.length - 1]?.date ?? '',
              ]),
            )
            toast('Concerns exported as CSV.')
          }}
        >
          ⤓ Concerns CSV
        </button>
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => {
            downloadCSV(
              'communitypulse-proposals.csv',
              ['ID', 'Title', 'Author', 'Status', 'Supports', 'Routed to', 'Submitted', 'Official response'],
              state.proposals.map((p) => [
                p.id,
                p.title,
                p.author,
                p.status,
                p.supports,
                p.routedTo,
                p.submittedAt,
                p.officialResponse?.text ?? '',
              ]),
            )
            toast('Proposals exported as CSV.')
          }}
        >
          ⤓ Proposals CSV
        </button>
        <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)' }}>
          For the municipal records office — opens in any spreadsheet.
        </span>
      </div>

      {error && <div className="field-error" style={{ marginTop: 14 }}>{error}</div>}

      {/* ------------------------------ accounts ------------------------------ */}
      <h2 className="section-title">Accounts</h2>
      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {state.users.map((u) => (
                <tr key={u.id}>
                  <td style={{ fontWeight: 600 }}>{u.name}</td>
                  <td style={{ color: 'var(--ink-secondary)' }}>{u.email}</td>
                  <td>
                    <span className={`pill ${u.role === 'admin' ? 'pill-violet' : 'pill-neutral'}`}>
                      <span className="pill-dot" aria-hidden="true" /> {u.role}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    {u.id !== me.id && (
                      <button
                        className="btn btn-sm btn-secondary"
                        onClick={() => {
                          dispatch({ type: 'admin-remove-user', id: u.id })
                          toast(`Removed account: ${u.name}.`)
                        }}
                      >
                        Remove
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form className="card" onSubmit={addUser} noValidate>
          <h3 style={{ fontSize: 'var(--fs-base)', marginBottom: 12 }}>Add an account</h3>
          <div className="field">
            <label className="field-label" htmlFor="u-name">Name</label>
            <input id="u-name" className="input" value={userForm.name} onChange={(e) => setUserForm({ ...userForm, name: e.target.value })} />
          </div>
          <div className="grid-2">
            <div className="field">
              <label className="field-label" htmlFor="u-email">Email</label>
              <input id="u-email" className="input" type="email" value={userForm.email} onChange={(e) => setUserForm({ ...userForm, email: e.target.value })} />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="u-pass">Password</label>
              <input id="u-pass" className="input" value={userForm.password} onChange={(e) => setUserForm({ ...userForm, password: e.target.value })} />
            </div>
          </div>
          <div className="field">
            <label className="field-label" htmlFor="u-role">Role</label>
            <select id="u-role" className="select" value={userForm.role} onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary">Create account</button>
        </form>
      </div>

      {/* ------------------------------ lessons ------------------------------ */}
      <h2 className="section-title">Curriculum</h2>
      <p className="section-sub">
        Removing a lesson hides it from every track; adding one publishes it to both country tracks
        at the end of the sequence.
      </p>
      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Lesson</th>
                <th>Source</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {lessons.map((l) => (
                <tr key={l.id}>
                  <td className="num">{l.order}</td>
                  <td style={{ fontWeight: 600 }}>{l.title}</td>
                  <td>
                    <span className="tag">{l.custom ? 'Admin-added' : 'Core'}</span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button
                      className="btn btn-sm btn-secondary"
                      onClick={() => {
                        dispatch({ type: 'admin-remove-lesson', id: l.id })
                        toast(`Removed lesson: ${l.title}.`)
                      }}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form className="card" onSubmit={addLesson} noValidate>
          <h3 style={{ fontSize: 'var(--fs-base)', marginBottom: 12 }}>Add a lesson</h3>
          <div className="grid-2">
            <div className="field">
              <label className="field-label" htmlFor="l-title">Title</label>
              <input id="l-title" className="input" value={lessonForm.title} onChange={(e) => setLessonForm({ ...lessonForm, title: e.target.value })} />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="l-min">Minutes</label>
              <input id="l-min" className="input" type="number" min="1" max="15" value={lessonForm.minutes} onChange={(e) => setLessonForm({ ...lessonForm, minutes: e.target.value })} />
            </div>
          </div>
          <div className="field">
            <label className="field-label" htmlFor="l-sum">Summary / takeaway</label>
            <input id="l-sum" className="input" value={lessonForm.summary} onChange={(e) => setLessonForm({ ...lessonForm, summary: e.target.value })} />
          </div>
          <div className="field">
            <label className="field-label" htmlFor="l-sh">Section heading</label>
            <input id="l-sh" className="input" value={lessonForm.sectionHeading} onChange={(e) => setLessonForm({ ...lessonForm, sectionHeading: e.target.value })} />
          </div>
          <div className="field">
            <label className="field-label" htmlFor="l-sb">Section body</label>
            <textarea id="l-sb" className="textarea" value={lessonForm.sectionBody} onChange={(e) => setLessonForm({ ...lessonForm, sectionBody: e.target.value })} />
          </div>
          <div className="field">
            <label className="field-label" htmlFor="l-q">Checkpoint question</label>
            <input id="l-q" className="input" value={lessonForm.question} onChange={(e) => setLessonForm({ ...lessonForm, question: e.target.value })} />
          </div>
          <div className="grid-2">
            {['A', 'B', 'C', 'D'].map((k) => (
              <div className="field" key={k}>
                <label className="field-label" htmlFor={`l-o${k}`}>Option {k}</label>
                <input id={`l-o${k}`} className="input" value={lessonForm[`option${k}`]} onChange={(e) => setLessonForm({ ...lessonForm, [`option${k}`]: e.target.value })} />
              </div>
            ))}
          </div>
          <div className="grid-2">
            <div className="field">
              <label className="field-label" htmlFor="l-ans">Correct option</label>
              <select id="l-ans" className="select" value={lessonForm.answer} onChange={(e) => setLessonForm({ ...lessonForm, answer: e.target.value })}>
                <option value={0}>A</option>
                <option value={1}>B</option>
                <option value={2}>C</option>
                <option value={3}>D</option>
              </select>
            </div>
            <div className="field">
              <label className="field-label" htmlFor="l-ex">Why (shown after answering)</label>
              <input id="l-ex" className="input" value={lessonForm.explain} onChange={(e) => setLessonForm({ ...lessonForm, explain: e.target.value })} />
            </div>
          </div>
          <button type="submit" className="btn btn-primary">Publish lesson</button>
        </form>
      </div>

      {/* ------------------------------ posts ------------------------------ */}
      {/* ------------------------ partner organizations ------------------------ */}
      <h2 className="section-title">Partner organizations</h2>
      <p className="section-sub">
        The recognized bodies a resident can route a proposal to. Residents pick from this list —
        they no longer free-type an office name.
      </p>
      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Organization</th>
                <th>Community</th>
                <th>Type</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {state.partners.map((o) => (
                <tr key={o.id}>
                  <td style={{ fontWeight: 600 }}>{o.name}</td>
                  <td><span className="tag">{countryLabel(o.country)}</span></td>
                  <td><span className="tag">{o.kind}</span></td>
                  <td style={{ textAlign: 'right' }}>
                    <button
                      className="btn btn-sm btn-secondary"
                      onClick={() => {
                        dispatch({ type: 'remove-partner', id: o.id })
                        toast('Partner organization removed.')
                      }}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form className="card" onSubmit={addPartner} noValidate>
          <h3 style={{ fontSize: 'var(--fs-base)', marginBottom: 12 }}>Add an organization</h3>
          <div className="field">
            <label className="field-label" htmlFor="o-name">Name</label>
            <input id="o-name" className="input" placeholder="e.g. Committee on Environment · San Isidro" value={partnerForm.name} onChange={(e) => setPartnerForm({ ...partnerForm, name: e.target.value })} />
          </div>
          <div className="grid-2">
            <div className="field">
              <label className="field-label" htmlFor="o-country">Community</label>
              <select id="o-country" className="select" value={partnerForm.country} onChange={(e) => setPartnerForm({ ...partnerForm, country: e.target.value })}>
                {countries.map((c) => (
                  <option key={c.id} value={c.id}>{c.flag} {c.label}</option>
                ))}
                <option value="all">Cross-region (all)</option>
              </select>
            </div>
            <div className="field">
              <label className="field-label" htmlFor="o-kind">Type</label>
              <select id="o-kind" className="select" value={partnerForm.kind} onChange={(e) => setPartnerForm({ ...partnerForm, kind: e.target.value })}>
                <option>Local government</option>
                <option>Youth government</option>
                <option>Partner municipality</option>
                <option>Civil-society partner</option>
              </select>
            </div>
          </div>
          <button type="submit" className="btn btn-primary">Add organization</button>
        </form>
      </div>

      {/* ------------------------ flagged content review ------------------------ */}
      <h2 className="section-title">Flagged for misinformation ({flaggedPosts.length})</h2>
      <p className="section-sub">
        Posts residents flagged as misleading. Review each: dismiss the flags if the post is fine,
        or remove the post.
      </p>
      {flaggedPosts.length === 0 ? (
        <div className="empty">No open flags — the exchange board is clear.</div>
      ) : (
        flaggedPosts.map((x) => (
          <div key={x.id} className="card" style={{ marginBottom: 12, borderColor: 'rgba(208,59,59,0.35)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', marginBottom: 8 }}>
              <div>
                <div style={{ fontWeight: 650 }}>{x.title}</div>
                <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)' }}>{x.community} · {x.author}</div>
              </div>
              <span className="pill pill-critical">
                <span className="pill-dot" aria-hidden="true" /> {x.flags.length} flag{x.flags.length === 1 ? '' : 's'}
              </span>
            </div>
            <ul style={{ margin: '0 0 12px', paddingLeft: 18, fontSize: 'var(--fs-sm)', color: 'var(--ink-secondary)' }}>
              {x.flags.map((f, i) => (
                <li key={i}>
                  <strong>{f.by}</strong> ({formatDate(f.date)}): {f.reason}
                </li>
              ))}
            </ul>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                className="btn btn-sm btn-secondary"
                onClick={() => { dispatch({ type: 'clear-flags-exchange', id: x.id }); toast('Flags dismissed — post kept.') }}
              >
                Dismiss flags (keep post)
              </button>
              <button
                className="btn btn-sm btn-secondary"
                onClick={() => { dispatch({ type: 'delete-exchange', id: x.id }); toast('Post removed.') }}
              >
                Remove post
              </button>
            </div>
          </div>
        ))
      )}

      {/* ------------------------ all posts ------------------------ */}
      <h2 className="section-title">Community posts</h2>
      <p className="section-sub">Exchange-board entries. Authors can delete their own; admins can remove any.</p>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Post</th>
              <th>Community</th>
              <th>Author</th>
              <th>Flags</th>
              <th>Date</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {state.exchange.map((x) => (
              <tr key={x.id}>
                <td style={{ fontWeight: 600 }}>{x.title}</td>
                <td style={{ color: 'var(--ink-secondary)' }}>{x.community}</td>
                <td style={{ color: 'var(--ink-secondary)' }}>{x.author}</td>
                <td className="num">{x.flags?.length ? `⚑ ${x.flags.length}` : '—'}</td>
                <td style={{ color: 'var(--ink-muted)' }}>{formatDate(x.postedAt)}</td>
                <td style={{ textAlign: 'right' }}>
                  <button
                    className="btn btn-sm btn-secondary"
                    onClick={() => {
                      dispatch({ type: 'delete-exchange', id: x.id })
                      toast('Post removed.')
                    }}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
