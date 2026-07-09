import { Link, useNavigate } from 'react-router-dom'
import { useAppState } from '../../context/AppState.jsx'
import { countries } from '../../data/lessons.js'
import { getLessons } from '../../utils/lessons.js'
import { formatCompact, formatDate, todayISO } from '../../utils/format.js'
import Seal from '../../components/ui/Seal.jsx'

const steps = [
  {
    n: '1',
    title: 'Learn',
    body: 'Six plain-language micro-lessons localized to your own institutions, each with a checkpoint quiz and a printable Civic Foundations certificate.',
  },
  {
    n: '2',
    title: 'Track',
    body: 'Residents report concerns with a photo and map pin; each moves through a visible pipeline, and every rejection carries a written explanation.',
  },
  {
    n: '3',
    title: 'Propose',
    body: 'A guided builder turns an idea into a structured proposal the community supports; adopted proposals become budget-tracked projects.',
  },
]

const checklist = [
  'Nominate a coordinating body (a youth council, a civic-education office, or an NGO partner).',
  'Localize the six lessons to your own laws and institutions — it is a data edit, not new code.',
  'Seed the glossary and partner-organization list for your area.',
  'Run a launch cohort; issue certificates to youth who complete the Learn module.',
  'Open Track and Propose to residents; assign an office to move concerns and respond to proposals.',
  'Publish the auto-generated impact report to your council each quarter.',
]

export default function AdoptBrief() {
  const { state } = useAppState()
  const lessonCount = getLessons(state).length

  const resolved = state.concerns.filter((c) => c.status === 'resolved').length
  const adopted = state.proposals.filter((p) => p.status === 'adopted').length
  const totalBudget = state.projects.reduce((s, p) => s + p.budget, 0)
  const totalSpent = state.projects.reduce((s, p) => s + p.spent, 0)

  const navigate = useNavigate()

  const measures = [
    ['Civic micro-lessons', `${lessonCount} lessons × ${countries.length} country tracks, each with a quiz and certificate`],
    ['Concerns', `${state.concerns.length} reported · ${resolved} resolved on the visible pipeline`],
    ['Projects tracked', `${state.projects.length} projects · ${formatCompact(totalSpent)} of ${formatCompact(totalBudget)} verified spending`],
    ['Proposals', `${state.proposals.length} generated · ${adopted} adopted & funded`],
    ['Exchange', `${state.exchange.length} cross-border practices shared`],
  ]

  return (
    <>
      <div className="no-print" style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16, flexWrap: 'wrap' }}>
        <button className="btn btn-secondary btn-sm" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <div className="crumb" style={{ marginBottom: 0 }}>
          <Link to="/dashboard">Dashboard</Link> / Adoption brief
        </div>
        <button className="btn btn-primary" style={{ marginLeft: 'auto' }} onClick={() => window.print()}>
          🖨 Print / save as PDF
        </button>
      </div>

      <div className="brief" role="document" aria-label="Adopt CommunityPulse — adoption brief">
        <div className="brief-inner">
          <div className="brief-masthead">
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
            <div>
              <div className="brief-eyebrow">Adoption brief · for a local government or partner</div>
              <h1 className="brief-title">Bring CommunityPulse to your community</h1>
            </div>
          </div>

          <p className="brief-lead">
            CommunityPulse turns young people from voters into contributors through one journey —
            <strong> Learn → Track → Propose</strong> — with a Europe–Asia Exchange woven through.
            It runs at zero budget on free, static web components, and localizing it to a new
            community is a content edit, not a rebuild.
          </p>

          <h2 className="brief-h2">The model</h2>
          <div className="brief-steps">
            {steps.map((s) => (
              <div className="brief-step" key={s.n}>
                <span className="brief-step-num">{s.n}</span>
                <div>
                  <div className="brief-step-title">{s.title}</div>
                  <p>{s.body}</p>
                </div>
              </div>
            ))}
          </div>

          <h2 className="brief-h2">What a pilot produces (live from this deployment)</h2>
          <table className="data-table">
            <tbody>
              {measures.map(([m, v]) => (
                <tr key={m}>
                  <td style={{ fontWeight: 650, width: '32%' }}>{m}</td>
                  <td style={{ color: 'var(--ink-secondary)' }}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2 className="brief-h2">How to run it in six steps</h2>
          <ol className="brief-checklist">
            {checklist.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ol>

          <div className="brief-goals">
            <strong>Aligned with the Global Goals:</strong> SDG 3 (Good Health & Well-being), 4
            (Quality Education), 16 (Peace, Justice & Strong Institutions), and 17 (Partnerships).
          </div>

          <p className="brief-foot">
            Issued {formatDate(todayISO())} · CommunityPulse Civic Transparency Portal · from voters
            to contributors.
          </p>
        </div>
      </div>
    </>
  )
}
