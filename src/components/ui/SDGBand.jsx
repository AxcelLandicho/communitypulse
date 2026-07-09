// The UN Sustainable Development Goals CommunityPulse advances. Compact band:
// official goal colors + number, a short line on how the app contributes.
// Icons are drawn inline (no external images) so it works offline.
const sdgs = [
  {
    n: 3,
    color: '#4C9F38',
    title: 'Good Health & Well-being',
    how: 'Health-service concerns and youth well-being proposals reach the right office.',
  },
  {
    n: 4,
    color: '#C5192D',
    title: 'Quality Education',
    how: 'Free civic-literacy micro-lessons, quizzes, and certificates for every young person.',
  },
  {
    n: 16,
    color: '#00689D',
    title: 'Peace, Justice & Strong Institutions',
    how: 'Transparent budgets, tracked concerns, and accountable, participatory local governance.',
  },
  {
    n: 17,
    color: '#19486A',
    title: 'Partnerships for the Goals',
    how: 'The Europe–Asia Exchange and partner organizations connect communities across borders.',
  },
]

export default function SDGBand() {
  return (
    <div className="sdg-band">
      {sdgs.map((s) => (
        <div className="sdg-card" key={s.n}>
          <div className="sdg-badge" style={{ background: s.color }}>
            <span className="sdg-num">{s.n}</span>
            <span className="sdg-label">SDG</span>
          </div>
          <div className="sdg-text">
            <div className="sdg-title">{s.title}</div>
            <p className="sdg-how">{s.how}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
