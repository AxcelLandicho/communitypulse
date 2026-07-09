import { useState } from 'react'
import { useAppState, useToast, ADMIN_CREDENTIALS } from '../../context/AppState.jsx'
import { countries } from '../../data/lessons.js'
import { PulseMark, Wordmark } from '../../components/layout/icons.jsx'

// The sign-in / register form. Reused as a full page (Login.jsx) and inside the
// landing-page modal. `startMode` sets the initial tab; `onDone` fires after a
// successful login/register (the modal uses it to close).
export default function AuthCard({ startMode = 'login', onDone }) {
  const { state, dispatch } = useAppState()
  const toast = useToast()
  const [mode, setMode] = useState(startMode)
  const [form, setForm] = useState({ name: '', email: '', password: '', country: 'ph' })
  const [error, setError] = useState('')

  const regions = [...new Set(countries.map((c) => c.region))]

  function set(k, v) {
    setForm({ ...form, [k]: v })
    if (error) setError('')
  }

  function submit(e) {
    e.preventDefault()
    const email = form.email.trim().toLowerCase()

    if (mode === 'login') {
      const user = state.users.find((u) => u.email === email && u.password === form.password)
      if (!user) {
        setError('No account matches that email and password.')
        return
      }
      dispatch({ type: 'login', userId: user.id })
      toast(`Welcome back, ${user.name}!`)
      onDone?.()
      return
    }

    if (form.name.trim().length < 2) return setError('Tell us your name (at least 2 characters).')
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Enter a valid email address.')
    if (state.users.some((u) => u.email === email))
      return setError('An account with that email already exists — sign in instead.')
    if (form.password.length < 6) return setError('Pick a password of at least 6 characters.')

    dispatch({
      type: 'register',
      name: form.name.trim(),
      email,
      password: form.password,
      country: form.country,
    })
    toast(`Welcome to CommunityPulse, ${form.name.trim()}!`)
    onDone?.()
  }

  return (
    <>
      <div className="auth-brand">
        <PulseMark size={40} />
        <div>
          <div className="topbar-brand-name"><Wordmark /></div>
          <div className="topbar-brand-tag">Civic Transparency Portal</div>
        </div>
      </div>

      <h1 className="page-title" style={{ marginTop: 16, fontSize: 'var(--fs-lg)' }}>
        {mode === 'login' ? 'Sign in to your community' : 'Create your account'}
      </h1>
      <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--ink-secondary)', marginTop: 6 }}>
        Your learning progress, concerns, proposals, and exchange posts belong to your account —
        on this device, no server needed.
      </p>

      <form onSubmit={submit} style={{ marginTop: 18 }} noValidate>
        {mode === 'register' && (
          <>
            <div className="field">
              <label className="field-label" htmlFor="a-name">Your name</label>
              <input
                id="a-name"
                className="input"
                placeholder="e.g. Alex Reyes"
                value={form.name}
                onChange={(e) => set('name', e.target.value)}
              />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="a-country">Where are you from?</label>
              <div className="field-help">Sets your starting Learn track — you can switch anytime.</div>
              <select
                id="a-country"
                className="select"
                value={form.country}
                onChange={(e) => set('country', e.target.value)}
              >
                {regions.map((region) => (
                  <optgroup key={region} label={region}>
                    {countries
                      .filter((c) => c.region === region)
                      .map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.flag} {c.label}
                        </option>
                      ))}
                  </optgroup>
                ))}
              </select>
            </div>
          </>
        )}
        <div className="field">
          <label className="field-label" htmlFor="a-email">Email</label>
          <input
            id="a-email"
            className="input"
            type="email"
            placeholder="you@example.org"
            value={form.email}
            onChange={(e) => set('email', e.target.value)}
          />
        </div>
        <div className="field">
          <label className="field-label" htmlFor="a-pass">Password</label>
          <input
            id="a-pass"
            className="input"
            type="password"
            placeholder={mode === 'register' ? 'At least 6 characters' : 'Your password'}
            value={form.password}
            onChange={(e) => set('password', e.target.value)}
          />
        </div>

        {error && <div className="field-error" style={{ marginBottom: 12 }}>{error}</div>}

        <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
          {mode === 'login' ? 'Sign in' : 'Create account & start the journey'}
        </button>
      </form>

      <div style={{ textAlign: 'center', marginTop: 14, fontSize: 'var(--fs-sm)' }}>
        {mode === 'login' ? (
          <>
            New here?{' '}
            <button className="btn-ghost" style={{ fontWeight: 650 }} onClick={() => { setMode('register'); setError('') }}>
              Create an account
            </button>
          </>
        ) : (
          <>
            Already have an account?{' '}
            <button className="btn-ghost" style={{ fontWeight: 650 }} onClick={() => { setMode('login'); setError('') }}>
              Sign in
            </button>
          </>
        )}
      </div>

      <div className="auth-demo">
        <strong>Demo admin</strong> · {ADMIN_CREDENTIALS.email} / {ADMIN_CREDENTIALS.password}
        <br />
        The admin can manage lessons, accounts, partner organizations, and posts.
      </div>
    </>
  )
}
