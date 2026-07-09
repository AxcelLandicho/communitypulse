import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { useAppState, useCurrentUser } from '../../context/AppState.jsx'
import { PulseMark } from './icons.jsx'

const steps = [
  {
    art: '👋',
    title: 'Welcome to CommunityPulse',
    body: 'A quick 30-second tour of the journey — from learning how local government works to proposing change yourself. You can replay this anytime from your dashboard.',
  },
  {
    art: '📘',
    title: '1 · Learn',
    body: 'Short, plain-language lessons taught through your own country’s institutions — Philippines, Singapore, or Bosnia & Herzegovina. Pass each checkpoint to unlock the next and earn a certificate.',
    to: '/learn',
  },
  {
    art: '📍',
    title: '2 · Track',
    body: 'Report a concern, pin it on the map, and watch it move through a visible pipeline: Submitted → Under review → In progress → Resolved. Every rejection carries an explanation.',
    to: '/track',
  },
  {
    art: '💡',
    title: '3 · Propose',
    body: 'Turn an idea into a structured proposal with the guided builder. The community supports it, the deciding body responds — and adopted proposals become funded projects you can track.',
    to: '/propose',
  },
  {
    art: '🌏',
    title: 'Woven through · The Exchange',
    body: 'See how communities across Asia and Europe solve the same problems, side by side — heart posts, comment, and flag anything misleading.',
    to: '/exchange',
  },
]

export default function OnboardingTour() {
  const { state, dispatch } = useAppState()
  const user = useCurrentUser()
  const navigate = useNavigate()
  const [i, setI] = useState(0)

  const seen = (state.tourSeen ?? []).includes(user?.id)
  const active = user && !seen

  useEffect(() => {
    if (!active) return
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [active])

  if (!active) return null

  const step = steps[i]
  const last = i === steps.length - 1

  function finish() {
    dispatch({ type: 'mark-tour-seen' })
    document.body.style.overflow = ''
  }

  function next() {
    if (last) {
      finish()
      navigate('/learn')
      return
    }
    const to = steps[i + 1]?.to
    if (to) navigate(to)
    setI(i + 1)
  }

  return createPortal(
    <div className="tour-scrim">
      <div className="tour-card" role="dialog" aria-modal="true" aria-label="Getting started">
        <div className="tour-progress">
          {steps.map((_, s) => (
            <span key={s} className={`tour-dot${s === i ? ' active' : s < i ? ' done' : ''}`} />
          ))}
        </div>

        <div className="tour-art" aria-hidden="true">{step.art}</div>
        <div className="tour-brand">
          <PulseMark size={22} />
          <span>CommunityPulse</span>
        </div>
        <h2 className="tour-title">{step.title}</h2>
        <p className="tour-body">{step.body}</p>

        <div className="tour-actions">
          <button className="btn-ghost" style={{ fontWeight: 650 }} onClick={finish}>
            Skip tour
          </button>
          <div style={{ display: 'flex', gap: 8 }}>
            {i > 0 && (
              <button className="btn btn-secondary" onClick={() => setI(i - 1)}>
                Back
              </button>
            )}
            <button className="btn btn-primary" onClick={next}>
              {last ? 'Start learning' : 'Next'}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
