import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAppState, useCurrentUser } from '../../context/AppState.jsx'
import { countries } from '../../data/lessons.js'
import { getLessons, getTrackProgress } from '../../utils/lessons.js'
import Seal from '../../components/ui/Seal.jsx'
import { formatDate, todayISO } from '../../utils/format.js'

export default function Certificate() {
  const { countryId } = useParams()
  const { state } = useAppState()
  const user = useCurrentUser()
  const navigate = useNavigate()

  const country = countries.find((c) => c.id === countryId)
  if (!country) {
    return (
      <div className="empty">
        Unknown track. <Link to="/learn">Back to Learn</Link>
      </div>
    )
  }

  const lessonList = getLessons(state)
  const track = getTrackProgress(state, country.id)
  const done = track.completed.filter((id) => lessonList.some((l) => l.id === id)).length
  const complete = done === lessonList.length && lessonList.length > 0
  const isAdmin = user.role === 'admin'

  if (!complete && !isAdmin) {
    return (
      <>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
          <button className="btn btn-secondary btn-sm" onClick={() => navigate(-1)}>
            ← Back
          </button>
          <div className="crumb" style={{ marginBottom: 0 }}>
            <Link to="/learn">Learn</Link> / Certificate
          </div>
        </div>
        <div className="card page-head-center" style={{ maxWidth: 560, margin: '40px auto', textAlign: 'center' }}>
          <h1 style={{ fontSize: 'var(--fs-lg)', marginBottom: 8 }}>Not earned yet</h1>
          <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--ink-secondary)', marginBottom: 18 }}>
            The Civic Foundations certificate is issued when every lesson of the {country.label}{' '}
            track is passed — you are at {done} of {lessonList.length}.
          </p>
          <Link to="/learn" className="btn btn-primary btn-lg">
            Continue the track
          </Link>
        </div>
      </>
    )
  }

  const totalCorrect = Object.values(track.scores).reduce((s, sc) => s + sc.correct, 0)
  const totalQuestions = Object.values(track.scores).reduce((s, sc) => s + sc.total, 0)
  const certNo = `CP-${country.id.toUpperCase()}-${String(user.id).replace(/\D/g, '').slice(-6) || '000001'}`
  const issued = todayISO()

  return (
    <>
      <div className="no-print" style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18, flexWrap: 'wrap' }}>
        <button className="btn btn-secondary btn-sm" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <div className="crumb" style={{ marginBottom: 0 }}>
          <Link to="/learn">Learn</Link> / Certificate · {country.label}
        </div>
        <button className="btn btn-primary" style={{ marginLeft: 'auto' }} onClick={() => window.print()}>
          🖨 Print / save as PDF
        </button>
      </div>

      {!complete && isAdmin && (
        <p className="no-print" style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)', marginBottom: 12 }}>
          Admin preview — issued certificates carry the learner's own record.
        </p>
      )}

      <div className="certificate" role="document" aria-label="Certificate of Civic Foundations">
        <div className="cert-inner">
          <div className="cert-seals">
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
          </div>

          <div className="cert-eyebrow">CommunityPulse · Civic Transparency Portal</div>
          <h1 className="cert-title">Certificate of Civic Foundations</h1>
          <div className="cert-rule" aria-hidden="true" />

          <p className="cert-lead">This certifies that</p>
          <div className="cert-name">{user.name}</div>
          <p className="cert-body">
            has completed all {lessonList.length} micro-lessons of the{' '}
            <strong>{country.flag} {country.label}</strong> civic-literacy track — local
            government structure, budgets, civic channels, public consultations, reading public
            projects, and participatory budgeting across Europe and Asia — passing every
            checkpoint{totalQuestions > 0 ? ` with ${totalCorrect} of ${totalQuestions} questions answered correctly` : ''}.
          </p>

          <div className="cert-meta">
            <div>
              <div className="cert-meta-label">Certificate no.</div>
              <div className="cert-meta-value">{certNo}</div>
            </div>
            <div>
              <div className="cert-meta-label">Date issued</div>
              <div className="cert-meta-value">{formatDate(issued)}</div>
            </div>
            <div>
              <div className="cert-meta-label">Learning track</div>
              <div className="cert-meta-value">{country.label}</div>
            </div>
          </div>

          <div className="cert-signatures">
            <div className="cert-sig">
              <div className="cert-sig-line" />
              <div className="cert-sig-role">Program Director</div>
              <div className="cert-sig-org">CommunityPulse</div>
            </div>
            <div className="cert-sig">
              <div className="cert-sig-line" />
              <div className="cert-sig-role">Youth Council Chair</div>
              <div className="cert-sig-org">Partner community</div>
            </div>
          </div>

          <p className="cert-foot">
            From voters to contributors — verified through checkpoint assessment on the
            CommunityPulse civic-literacy curriculum.
          </p>
        </div>
      </div>
    </>
  )
}
