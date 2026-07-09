// Circular authority seal with text on a ring path — pure SVG, no assets.
let sealSeq = 0

export default function Seal({ ringText, icon, tone = '#0d1b30' }) {
  const id = `seal-ring-${++sealSeq}`
  return (
    <svg viewBox="0 0 100 100" className="seal" role="img" aria-label={ringText}>
      <defs>
        <path id={id} d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" />
      </defs>
      <circle cx="50" cy="50" r="49" fill="#f4f7fb" />
      <circle cx="50" cy="50" r="46.5" fill="none" stroke={tone} strokeWidth="1.6" />
      <circle cx="50" cy="50" r="27" fill="none" stroke={tone} strokeWidth="1" strokeDasharray="2.5 2.5" />
      <text
        fontSize="8.2"
        fontWeight="700"
        letterSpacing="1.6"
        fill={tone}
        style={{ textTransform: 'uppercase', fontFamily: 'var(--font)' }}
      >
        <textPath href={`#${id}`} startOffset="0">
          {ringText}
        </textPath>
      </text>
      <g transform="translate(50 52)">{icon}</g>
    </svg>
  )
}
