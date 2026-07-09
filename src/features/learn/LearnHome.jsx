import { Link } from 'react-router-dom'
import { useAppState, useCurrentUser } from '../../context/AppState.jsx'
import { countries, learnBadges } from '../../data/lessons.js'
import { getLessons, getTrackProgress, isUnlocked } from '../../utils/lessons.js'
import { channels } from '../../data/channels.js'
import Meter from '../../components/ui/Meter.jsx'
import { IconArrow, IconCheck } from '../../components/layout/icons.jsx'

export default function LearnHome() {
  const { state, dispatch } = useAppState()
  const user = useCurrentUser()
  const isAdmin = user.role === 'admin'
  const country = countries.find((c) => c.id === state.learnCountry) ?? countries[0]
  const regions = [...new Set(countries.map((c) => c.region))]

  const lessonList = getLessons(state)
  const track = getTrackProgress(state, country.id)
  const done = track.completed.filter((id) => lessonList.some((l) => l.id === id))

  return (
    <>
      <header className="page-head page-head-center">
        <div className="page-head-kicker" aria-hidden="true">
          <span>📘</span>
          <span>🏛️</span>
          <span>🎓</span>
        </div>
        <div className="page-eyebrow">
          {isAdmin ? 'Curriculum oversight · every lesson open to you' : 'Step 1 of the journey · The classroom'}
        </div>
        <h1 className="page-title">{isAdmin ? 'Curriculum' : 'Learn — the civic-literacy core'}</h1>
        <div className="track-select">
          <label htmlFor="learn-country">Learn through the institutions of</label>
          <select
            id="learn-country"
            className="select"
            value={country.id}
            onChange={(e) => dispatch({ type: 'set-country', country: e.target.value })}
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
        <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)', marginTop: 10 }}>
          Each track has its own lessons, quizzes, and completion — finish the {country.flag}{' '}
          {country.label} track here, then switch and see how another country does it.
        </p>
      </header>

      <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 220 }}>
          <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 600, marginBottom: 6 }}>
            {country.flag} {country.label} track · {done.length} of {lessonList.length} lessons
          </div>
          <Meter
            value={done.length}
            max={lessonList.length}
            good={done.length === lessonList.length}
            ariaLabel={`${done.length} of ${lessonList.length} lessons completed on the ${country.label} track`}
          />
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          {learnBadges.map((b) => {
            const threshold = b.id === 'civic-foundations' ? lessonList.length : b.threshold
            const earned = done.length >= threshold
            return earned ? (
              <span key={b.id} className="badge-medal" title={b.rule}>
                <IconCheck /> {b.label}
              </span>
            ) : (
              <span key={b.id} className="tag" title={b.rule}>
                {b.label}
              </span>
            )
          })}
          {done.length === lessonList.length && lessonList.length > 0 && (
            <Link to={`/certificate/${country.id}`} className="btn btn-primary btn-sm">
              View your certificate <IconArrow />
            </Link>
          )}
        </div>
      </div>

      <h2 className="section-title">Micro-lessons · {country.flag} {country.label} track</h2>
      <p className="section-sub">
        Finish a lesson (score at least 50% on its checkpoint) to unlock the next.
      </p>
      <div className="grid-2">
        {lessonList.map((lesson, i) => {
          const completed = done.includes(lesson.id)
          const unlocked = isAdmin || isUnlocked(lessonList, i, track)
          const score = track.scores[lesson.id]

          const inner = (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'flex-start' }}>
                <span className="tag">Lesson {i + 1} · {lesson.minutes} min</span>
                {completed ? (
                  <span className="pill pill-good">
                    <span className="pill-dot" aria-hidden="true" /> Completed
                    {score ? ` · ${score.correct}/${score.total}` : ''}
                  </span>
                ) : unlocked ? (
                  <span className="pill pill-info">
                    <span className="pill-dot" aria-hidden="true" /> Unlocked
                  </span>
                ) : (
                  <span className="pill pill-neutral">
                    <span className="pill-dot" aria-hidden="true" /> Locked
                  </span>
                )}
              </div>
              <h3 style={{ fontSize: 'var(--fs-md)', margin: '10px 0 6px' }}>{lesson.title}</h3>
              <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--ink-secondary)' }}>{lesson.summary}</p>
              {!unlocked && (
                <div className="locked-note" style={{ marginTop: 10 }}>
                  Pass Lesson {i} to unlock this one
                </div>
              )}
            </>
          )

          return unlocked ? (
            <Link key={lesson.id} to={`/learn/${lesson.id}`} className="card card-click">
              {inner}
            </Link>
          ) : (
            <div key={lesson.id} className="card card-click card-locked" aria-disabled="true">
              {inner}
            </div>
          )
        })}
      </div>

      <h2 className="section-title">Which channel do I use?</h2>
      <div className="grid-3">
        {channels.map((ch) => (
          <div key={ch.id} className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.6rem' }}>{ch.icon}</div>
            <h3 style={{ fontSize: 'var(--fs-base)', margin: '8px 0 2px' }}>{ch.label}</h3>
            <div style={{ fontSize: 'var(--fs-xs)', fontWeight: 650, color: 'var(--ink-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {ch.tagline}
            </div>
            <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--ink-secondary)', margin: '8px 0 12px' }}>
              {ch.definition}
            </p>
            <Link to="/learn/channels" className="btn btn-ghost btn-sm">
              Full guide <IconArrow />
            </Link>
          </div>
        ))}
      </div>
    </>
  )
}
