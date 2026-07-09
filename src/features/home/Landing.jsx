import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useAppState, useT } from '../../context/AppState.jsx'
import { getLessons } from '../../utils/lessons.js'
import { countries } from '../../data/lessons.js'
import AuthCard from '../auth/AuthCard.jsx'
import Seal from '../../components/ui/Seal.jsx'
import { useCountUp } from '../../hooks/useCountUp.js'
import { formatDate } from '../../utils/format.js'
import { IconArrow, PulseMark, Wordmark } from '../../components/layout/icons.jsx'

const journey = [
  {
    n: 'Step 1 · Learn',
    color: 'var(--amber)',
    title: 'Understand how your local government works',
    body: 'Plain-language micro-lessons on budgets, consultations, and officials — taught through your own country’s institutions, Philippines or Bosnia & Herzegovina.',
  },
  {
    n: 'Step 2 · Track',
    color: 'var(--accent-strong)',
    title: 'Report concerns and watch them move',
    body: 'Pin a concern on the map and follow it through a visible pipeline — submitted, under review, in progress, resolved. Rejections always carry an explanation.',
  },
  {
    n: 'Step 3 · Propose',
    color: 'var(--violet)',
    title: 'Turn what you learned into a proposal',
    body: 'A guided builder turns your idea into a structured proposal the community can support — and the project dashboard shows adopted ideas becoming funded, budget-tracked projects.',
  },
]

function HeroStat({ prefix = '', value, suffix = '', sub, label, decimals = 0 }) {
  const [ref, n] = useCountUp(value, { decimals })
  return (
    <div className="hero-stat" ref={ref}>
      <div className="hero-stat-value">
        {prefix}
        {decimals ? n.toFixed(decimals) : Math.round(n).toLocaleString()}
        {suffix}
      </div>
      {sub && <div className="hero-stat-sub">{sub}</div>}
      <div className="hero-stat-label">{label}</div>
    </div>
  )
}

function buildFeed(state) {
  const items = []
  for (const p of state.projects.slice(0, 3)) {
    const u = p.updates[p.updates.length - 1]
    items.push(
      <>
        <strong>{p.name}</strong> — {u.note}
      </>,
    )
  }
  const c = state.concerns[0]
  if (c) {
    items.push(
      <>
        Concern <strong>{c.title}</strong> is {c.status.replace('-', ' ')}
      </>,
    )
  }
  const adopted = state.proposals.find((p) => p.status === 'adopted')
  if (adopted) {
    items.push(
      <>
        Proposal adopted & funded: <strong>{adopted.title}</strong>
      </>,
    )
  }
  const x = state.exchange[0]
  if (x) {
    items.push(
      <>
        New exchange entry from <strong>{x.community}</strong> · {formatDate(x.postedAt)}
      </>,
    )
  }
  return items
}

export default function Landing({ autoAuth = null }) {
  const { state } = useAppState()
  const t = useT()
  const [auth, setAuth] = useState(autoAuth) // null | 'login' | 'register'

  const totalBudget = state.projects.reduce((s, p) => s + p.budget, 0)
  const resolved = state.concerns.filter((c) => c.status === 'resolved').length
  const adopted = state.proposals.filter((p) => p.status === 'adopted').length
  const lessonCount = getLessons(state).length
  const trackCount = countries.length
  const feed = buildFeed(state)

  useEffect(() => {
    if (!auth) return
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setAuth(null)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [auth])

  return (
    <div className="theme-home">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="topbar-brand">
            <PulseMark size={32} />
            <div>
              <div className="topbar-brand-name"><Wordmark /></div>
              <div className="topbar-brand-tag">Civic Transparency Portal</div>
            </div>
          </div>
          <div className="landing-cta-wrap">
            <span className="landing-arrow" aria-hidden="true">
              {t('landing.starthere')}
              <svg viewBox="0 0 40 24" width="46" height="28">
                <path
                  d="M2 12h30M26 5l8 7-8 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <button className="btn btn-primary" onClick={() => setAuth('login')}>
              {t('action.signin')} <IconArrow />
            </button>
          </div>
        </div>
      </header>

      <section className="hero">
        <svg className="hero-skyline" viewBox="0 0 1200 130" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M0 130V96h42V70h30v26h24V52h40v44h28V80h36v16h30V38h14V26h14v12h14v58h44V64h36v32h26V44h46v52h30V72h38v24h24V30h16V16h16v14h16v66h48V78h40v18h30V56h44v40h26V84h40v12h34V48h42v48h28V70h38v26h30V60h44v36h34V88h40v42Z"
            fill="#060d19"
          />
          <path
            d="M0 130v-20h60v-14h36v14h50V88h42v22h56V96h48v14h64V82h40v28h70v-18h52v18h72V92h46v18h60v-12h44v12h68V86h48v24h62v-16h46v16h66v-10h50v10h60v-14h40v24Z"
            fill="#0a1424"
            opacity="0.9"
          />
        </svg>

        <div className="anim">
          <span className="hero-eyebrow">
            <span className="ticker-dot" /> Youth-led local governance · Asia ↔ Europe
          </span>
        </div>

        <h1 className="hero-title anim anim-d1">From voters to contributors.</h1>

        <div className="hero-seals anim anim-d2">
          <Seal
            ringText="COMMUNITYPULSE · CIVIC LITERACY SEAL ·"
            icon={
              <path
                d="M-14 0h7l3.5-9 5 16 4-10 2 3h7"
                fill="none"
                stroke="#0d1b30"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                transform="translate(0 -2)"
              />
            }
          />
          <Seal
            ringText="SAN ISIDRO COMMUNITY · YOUTH COUNCIL ·"
            tone="#7a1f2b"
            icon={
              <g transform="translate(0 -2)">
                <circle r="9" fill="none" stroke="#7a1f2b" strokeWidth="2" />
                <path d="M0-9 2.4-3.2 8.6-2.8 3.9 1.2 5.3 7.3 0 4 -5.3 7.3 -3.9 1.2 -8.6 -2.8 -2.4 -3.2Z" fill="#b8860b" transform="scale(0.62)" />
              </g>
            }
          />
          <Seal
            ringText="EUROPE–ASIA EXCHANGE · SUMMER SCHOOL ·"
            tone="#1c4b8f"
            icon={
              <g transform="translate(0 -2)" fill="#1c4b8f">
                <circle cx="-6" cy="-3" r="3.4" />
                <circle cx="6" cy="-3" r="3.4" />
                <path d="M-11 8c0-4 2.2-6.4 5-6.4S-1 4-1 8Zm12 0c0-4 2.2-6.4 5-6.4S21 4 21 8Z" transform="translate(-5 0) scale(0.9)" />
              </g>
            }
          />
        </div>

        <p className="hero-sub anim anim-d3">
          Plenty of platforms let citizens participate. CommunityPulse builds the capability to —
          learn how local government works, track every peso in motion, then propose what should
          happen next. Your community is the classroom.
        </p>

        <div className="hero-cta anim anim-d4">
          <button className="btn btn-lg btn-hero-light" onClick={() => setAuth('register')}>
            Start the journey — create your account
          </button>
          <button className="btn btn-lg btn-hero-outline" onClick={() => setAuth('login')}>
            Sign in
          </button>
        </div>

        <div className="hero-stats anim anim-d5">
          <HeroStat prefix="₱" value={totalBudget / 1_000_000} decimals={2} suffix="M" label="Tracked project funds" />
          <HeroStat value={lessonCount} suffix={` × ${trackCount}`} sub="Philippines · Singapore · Bosnia" label="Civic micro-lessons" />
          <HeroStat value={state.concerns.length} sub={`${resolved} resolved`} label="Concerns in the pipeline" />
          <HeroStat value={state.proposals.length} sub={`${adopted} adopted & funded`} label="Youth proposals" />
        </div>
      </section>

      <div className="ticker" aria-label="Live community feed">
        <div className="ticker-label">
          <span className="ticker-dot" /> Live Community Feed
        </div>
        <div className="ticker-viewport">
          <div className="ticker-track">
            {[...feed, ...feed].map((item, i) => (
              <span className="ticker-item" key={i}>
                <span className="ticker-sep">›</span> {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="main" style={{ minHeight: 'auto' }}>
        <div className="main-inner" style={{ paddingBottom: 48 }}>
          <h2 className="section-title" style={{ marginTop: 36 }}>
            One journey, three steps
          </h2>
          <section className="journey" aria-label="The Learn, Track, Propose journey">
            {journey.map((j) => (
              <div key={j.n} className="card journey-card">
                <div className="journey-num" style={{ color: j.color }}>
                  {j.n}
                </div>
                <h3 style={{ fontSize: 'var(--fs-md)', margin: '8px 0' }}>{j.title}</h3>
                <p style={{ color: 'var(--ink-secondary)', fontSize: 'var(--fs-sm)' }}>{j.body}</p>
              </div>
            ))}
          </section>

          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <button className="btn btn-primary btn-lg" onClick={() => setAuth('register')}>
              Join your community <IconArrow />
            </button>
          </div>
        </div>
      </div>

      <footer className="footer">
        CommunityPulse — from voters to contributors. Learn · Track · Propose, with the
        Europe–Asia Exchange woven through.
      </footer>

      {auth &&
        createPortal(
          <div
            className="modal-scrim"
            onClick={(e) => {
              if (e.target === e.currentTarget) setAuth(null)
            }}
          >
            <div className="modal auth-modal" role="dialog" aria-modal="true" aria-label="Sign in or register">
              <button type="button" className="modal-close" aria-label="Close" style={{ position: 'absolute', top: 14, right: 14 }} onClick={() => setAuth(null)}>
                ✕
              </button>
              <AuthCard startMode={auth} onDone={() => setAuth(null)} />
            </div>
          </div>,
          document.body,
        )}
    </div>
  )
}
