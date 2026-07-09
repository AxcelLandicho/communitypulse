import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { countries } from '../../data/lessons.js'
import { lessonReferences } from '../../data/references.js'
import { getLessons, getTrackProgress, isUnlocked } from '../../utils/lessons.js'
import { useAppState, useCurrentUser, useToast } from '../../context/AppState.jsx'
import { IconArrow, IconCheck } from '../../components/layout/icons.jsx'

// Illustration sets per lesson — banner trio + one emoji per section.
const lessonArt = {
  'how-local-gov-works': {
    banner: ['🏘️', '🏛️', '🧑‍🤝‍🧑'],
    caption: 'Your community, its council, and where you fit in',
    sections: ['🏘️', '🪑', '🙋'],
  },
  'how-budgets-are-decided': {
    banner: ['🪙', '🏦', '📊'],
    caption: 'A budget is a plan written in numbers',
    sections: ['🪙', '🗓️', '🔍'],
  },
  'concern-complaint-proposal': {
    banner: ['📍', '⚖️', '💡'],
    caption: 'Three channels, three different results',
    sections: ['📍', '⚖️', '💡'],
  },
  'how-consultations-work': {
    banner: ['🎤', '🏛️', '📝'],
    caption: 'Show up with one prepared question',
    sections: ['📜', '🎤', '🔁'],
  },
  'reading-a-project': {
    banner: ['🧾', '📷', '🔗'],
    caption: 'Budget · timeline · beneficiaries · evidence',
    sections: ['🧾', '📷', '🔗'],
  },
  'participatory-budgeting-eu-asia': {
    banner: ['🌍', '🤝', '🌏'],
    caption: 'Two answers to the same question',
    sections: ['🔄', '🎓', '🚀'],
  },
  'ai-regulation': {
    banner: ['🤖', '⚖️', '🛡️'],
    caption: 'AI in public services is an accountability question',
    sections: ['🤖', '📜', '🙋'],
  },
  'digital-government': {
    banner: ['📱', '🏛️', '🌐'],
    caption: 'Digital access counts only if no one is left out',
    sections: ['⚖️', '🪪', '🤝'],
  },
}

const defaultArt = { banner: ['📘', '🏛️', '✏️'], caption: 'A lesson from your community', sections: [] }

export default function LessonDetail() {
  const { lessonId } = useParams()
  const { state, dispatch } = useAppState()
  const user = useCurrentUser()
  const toast = useToast()
  const navigate = useNavigate()

  const [answers, setAnswers] = useState({})
  const [checked, setChecked] = useState(false)

  const lessonList = getLessons(state)
  const index = lessonList.findIndex((l) => l.id === lessonId)
  const lesson = lessonList[index]

  const country = countries.find((c) => c.id === state.learnCountry) ?? countries[0]
  const track = getTrackProgress(state, country.id)

  if (!lesson) {
    return (
      <div className="empty">
        Lesson not found. <Link to="/learn">Back to Learn</Link>
      </div>
    )
  }

  const prev = index > 0 ? lessonList[index - 1] : null
  if (user.role !== 'admin' && !isUnlocked(lessonList, index, track)) {
    return (
      <>
        <div className="crumb">
          <Link to="/learn">Learn</Link> / Lesson {index + 1}
        </div>
        <div className="card page-head-center" style={{ maxWidth: 560, margin: '40px auto', textAlign: 'center' }}>
          <h1 style={{ fontSize: 'var(--fs-lg)', marginBottom: 8 }}>This lesson is still locked</h1>
          <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--ink-secondary)', marginBottom: 18 }}>
            Lessons unlock in order on the {country.flag} {country.label} track — each one teaches
            a skill the next one builds on. Pass{' '}
            <strong>Lesson {index}: {prev.title}</strong> (at least 50% on its checkpoint) to open
            this one.
          </p>
          <Link to={`/learn/${prev.id}`} className="btn btn-primary btn-lg">
            Go to Lesson {index} <IconArrow />
          </Link>
        </div>
      </>
    )
  }

  const art = lessonArt[lesson.id] ?? defaultArt
  const variant = lesson.variants[country.id] ?? lesson.variants.ph
  const references = lessonReferences[lesson.id]?.[country.id] ?? []
  const completed = track.completed.includes(lesson.id)
  const next = lessonList[index + 1]
  const allAnswered = variant.quiz.every((_, i) => answers[i] !== undefined)
  const correctCount = variant.quiz.filter((q, i) => answers[i] === q.answer).length
  const passed = correctCount * 2 >= variant.quiz.length // at least 50%

  function checkQuiz() {
    setChecked(true)
    if (passed) {
      dispatch({
        type: 'complete-lesson',
        lessonId: lesson.id,
        country: country.id,
        score: { correct: correctCount, total: variant.quiz.length },
      })
      toast(
        correctCount === variant.quiz.length
          ? `Perfect score — lesson ${index + 1} complete on the ${country.label} track!`
          : `Lesson ${index + 1} complete — ${correctCount}/${variant.quiz.length} correct.`,
      )
    } else {
      toast(`Score below 50% (${correctCount}/${variant.quiz.length}) — review the lesson and retake the checkpoint.`)
    }
  }

  function retryQuiz() {
    setAnswers({})
    setChecked(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <div className="crumb">
        <Link to="/learn">Learn</Link> / Lesson {index + 1}
      </div>
      <header className="page-head">
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8, flexWrap: 'wrap' }}>
          <span className="tag">Lesson {index + 1} of {lessonList.length}</span>
          <span className="tag">{lesson.minutes} min read</span>
          <span className="tag" title="Switch tracks on the Learn page">
            {country.flag} {country.label} track
          </span>
          {completed && (
            <span className="pill pill-good">
              <span className="pill-dot" aria-hidden="true" /> Completed
            </span>
          )}
        </div>
        <h1 className="page-title">{lesson.title}</h1>
        <p className="page-sub">{lesson.summary}</p>
      </header>

      <div className="lesson-grid">
        <div>
          {variant.sections.map((s, i) => (
            <section key={s.heading} className="card lesson-section" style={{ marginBottom: 14 }}>
              <span className="section-emoji" aria-hidden="true">
                {art.sections[i] ?? '📘'}
              </span>
              <div>
                <h2 style={{ fontSize: 'var(--fs-md)', marginBottom: 8 }}>{s.heading}</h2>
                <p style={{ color: 'var(--ink-secondary)' }}>{s.body}</p>
              </div>
            </section>
          ))}
        </div>

        <aside className="lesson-rail">
          <div className="lesson-art">
            <div className="lesson-art-emojis" aria-hidden="true">
              {art.banner.map((e, i) => (
                <span key={i}>{e}</span>
              ))}
            </div>
            <p className="lesson-art-caption">{art.caption}</p>
          </div>

          <div
            className="card"
            style={{ background: 'var(--amber-wash)', borderColor: 'rgba(192,86,33,0.3)' }}
          >
            <div style={{ fontSize: 'var(--fs-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--sec-deep)', marginBottom: 6 }}>
              The takeaway
            </div>
            <p style={{ fontWeight: 550, fontSize: 'var(--fs-sm)' }}>{variant.takeaway}</p>
          </div>

          <div className="card">
            <h3 style={{ fontSize: 'var(--fs-sm)', marginBottom: 8 }}>In this lesson</h3>
            <dl style={{ margin: 0 }}>
              <div className="kv">
                <dt>Reading time</dt>
                <dd>{lesson.minutes} minutes</dd>
              </div>
              <div className="kv">
                <dt>Learning track</dt>
                <dd>{country.flag} {country.label}</dd>
              </div>
              <div className="kv">
                <dt>Checkpoint questions</dt>
                <dd>{variant.quiz.length}</dd>
              </div>
              <div className="kv">
                <dt>Passing score</dt>
                <dd>At least 50%</dd>
              </div>
              <div className="kv">
                <dt>Status</dt>
                <dd>{completed ? '✓ Completed' : 'In progress'}</dd>
              </div>
            </dl>
          </div>

          {references.length > 0 && (
            <div className="card">
              <h3 style={{ fontSize: 'var(--fs-sm)', marginBottom: 8 }}>References</h3>
              <ol className="refs">
                {references.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ol>
              <p style={{ fontSize: '0.6563rem', color: 'var(--ink-muted)', marginTop: 10, borderTop: '1px dashed var(--baseline)', paddingTop: 8 }}>
                Simplified for learning — the current text of the law and official sources prevail.
              </p>
            </div>
          )}
        </aside>
      </div>

      <h2 className="section-title">Checkpoint</h2>
      <p className="section-sub">
        Score at least 50% to complete the lesson and unlock the next one — below that, review the
        lesson and retake the checkpoint.
      </p>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {variant.quiz.map((q, qi) => (
          <div key={qi} className="card">
            <p style={{ fontWeight: 600, marginBottom: 12 }}>
              {qi + 1}. {q.q}
            </p>
            {q.options.map((opt, oi) => {
              const selected = answers[qi] === oi
              let cls = 'quiz-option'
              if (checked && oi === q.answer) cls += ' correct'
              else if (checked && selected && oi !== q.answer) cls += ' incorrect'
              else if (selected) cls += ' selected'
              return (
                <button
                  key={oi}
                  className={cls}
                  disabled={checked}
                  onClick={() => setAnswers({ ...answers, [qi]: oi })}
                >
                  <span className="quiz-key">{String.fromCharCode(65 + oi)}</span>
                  <span>{opt}</span>
                </button>
              )
            })}
            {checked && (
              <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--ink-secondary)', marginTop: 8 }}>
                <strong>{answers[qi] === q.answer ? 'Correct. ' : 'Not quite. '}</strong>
                {q.explain}
              </p>
            )}
          </div>
        ))}
      </div>

      {checked && !passed && (
        <div className="card" style={{ marginTop: 18, background: 'var(--status-critical-wash)', borderColor: 'rgba(208,59,59,0.3)' }}>
          <p style={{ fontWeight: 650, color: 'var(--status-critical-text)', marginBottom: 4 }}>
            {correctCount}/{variant.quiz.length} correct — below the 50% passing mark.
          </p>
          <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--ink-secondary)' }}>
            The next lesson stays locked until you pass. Reread the sections above, then retake the
            checkpoint — the point is the understanding, not the attempt count.
          </p>
        </div>
      )}

      <div style={{ display: 'flex', gap: 10, marginTop: 22, flexWrap: 'wrap' }}>
        {!checked ? (
          <button className="btn btn-primary btn-lg" disabled={!allAnswered} onClick={checkQuiz}>
            <IconCheck /> Check answers
          </button>
        ) : passed ? (
          next ? (
            <button className="btn btn-primary btn-lg" onClick={() => { setAnswers({}); setChecked(false); navigate(`/learn/${next.id}`) }}>
              Next: {next.title} <IconArrow />
            </button>
          ) : (
            <Link to="/track" className="btn btn-primary btn-lg">
              Track complete — continue to Track <IconArrow />
            </Link>
          )
        ) : (
          <button className="btn btn-primary btn-lg" onClick={retryQuiz}>
            ↻ Review & retake the checkpoint
          </button>
        )}
        <Link to="/learn" className="btn btn-secondary btn-lg">
          Back to lessons
        </Link>
      </div>
    </>
  )
}
