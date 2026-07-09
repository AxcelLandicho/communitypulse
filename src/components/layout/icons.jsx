// Line icons, 18px grid, 1.7 stroke — consistent with the quiet visual system.
const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export const IconHome = (props) => (
  <svg viewBox="0 0 24 24" className="nav-icon" {...base} {...props}>
    <path d="M3 10.5 12 3l9 7.5" />
    <path d="M5 9.5V21h5v-6h4v6h5V9.5" />
  </svg>
)

export const IconLearn = (props) => (
  <svg viewBox="0 0 24 24" className="nav-icon" {...base} {...props}>
    <path d="M12 4 2.5 8.5 12 13l9.5-4.5L12 4Z" />
    <path d="M6 10.7V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-5.3" />
  </svg>
)

export const IconTrack = (props) => (
  <svg viewBox="0 0 24 24" className="nav-icon" {...base} {...props}>
    <path d="M3 17.5h18" />
    <path d="M5.5 17.5V11M10 17.5V6.5M14.5 17.5V9M19 17.5V4.5" />
  </svg>
)

export const IconPropose = (props) => (
  <svg viewBox="0 0 24 24" className="nav-icon" {...base} {...props}>
    <path d="M9 18h6M10 21h4" />
    <path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.3 2.2h4.6c.2-.9.6-1.6 1.3-2.2A6 6 0 0 0 12 3Z" />
  </svg>
)

export const IconExchange = (props) => (
  <svg viewBox="0 0 24 24" className="nav-icon" {...base} {...props}>
    <path d="M4 7h13M14 3.5 17.5 7 14 10.5" />
    <path d="M20 17H7M10 13.5 6.5 17l3.5 3.5" />
  </svg>
)

export const IconGlossary = (props) => (
  <svg viewBox="0 0 24 24" className="nav-icon" {...base} {...props}>
    <path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H19v17.5H7.5A2.5 2.5 0 0 0 5 22V4.5Z" />
    <path d="M5 19.5A2.5 2.5 0 0 1 7.5 17H19" />
  </svg>
)

export const IconFlag = (props) => (
  <svg viewBox="0 0 24 24" width="15" height="15" {...base} {...props}>
    <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
  </svg>
)

export const IconAccessibility = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="4" r="1.6" />
    <path d="M4.5 8.5c2.5 1 5 1.5 7.5 1.5s5-.5 7.5-1.5" />
    <path d="M12 10v5M12 15l-3.2 5.5M12 15l3.2 5.5" />
  </svg>
)

export const IconBell = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...props}>
    <path d="M18 16H6c1.2-1.1 1.8-2.2 1.8-4.6 0-3 1.6-5.4 4.2-5.4s4.2 2.4 4.2 5.4c0 2.4.6 3.5 1.8 4.6Z" />
    <path d="M10.2 19a1.9 1.9 0 0 0 3.6 0M12 6V4" />
  </svg>
)

export const IconMenu = (props) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...base} {...props}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
)

export const IconArrow = (props) => (
  <svg viewBox="0 0 24 24" width="15" height="15" {...base} {...props}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export const IconCheck = (props) => (
  <svg viewBox="0 0 24 24" width="15" height="15" {...base} {...props}>
    <path d="m4.5 12.5 5 5L19.5 7" />
  </svg>
)

export const IconExternal = (props) => (
  <svg viewBox="0 0 24 24" width="13" height="13" {...base} {...props}>
    <path d="M14 4h6v6M20 4l-9 9" />
    <path d="M19 13.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5.5" />
  </svg>
)

// Civic-seal rosette: a scalloped stamp edge in ink-navy with the community
// pulse crossing it in amber — the app's stamp/gazette identity in miniature.
export const PulseMark = ({ size = 34 }) => (
  <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true">
    <g fill="#1d2a3f">
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * Math.PI) / 6
        return (
          <circle
            key={i}
            cx={20 + Math.cos(a) * 15.5}
            cy={20 + Math.sin(a) * 15.5}
            r="4"
          />
        )
      })}
      <circle cx="20" cy="20" r="15.5" />
    </g>
    <circle cx="20" cy="20" r="13" fill="none" stroke="#f7f5f0" strokeWidth="1.1" opacity="0.9" />
    <path
      d="M10.5 20.5h3.6l2.2-5.5 3.7 10 2.6-6.5 1.4 2h5.5"
      fill="none"
      stroke="#e8963f"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

// Two-tone serif wordmark: Community in ink, Pulse in accent.
export const Wordmark = () => (
  <>
    Community<span className="wm-accent">Pulse</span>
  </>
)
