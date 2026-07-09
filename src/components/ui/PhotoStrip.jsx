// Before / during / after evidence photos. In the pilot these are
// placeholder frames; the data model already carries phase + caption.
export default function PhotoStrip({ photos }) {
  return (
    <div className="photo-strip">
      {photos.map((p) => (
        <figure
          key={p.phase}
          className="photo-ph"
          style={{
            margin: 0,
            background: `linear-gradient(160deg, ${p.hue} 0%, ${shade(p.hue)} 100%)`,
          }}
        >
          <figcaption>
            {p.phase} · {p.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

function shade(hex) {
  const n = parseInt(hex.slice(1), 16)
  const r = Math.max(0, ((n >> 16) & 255) - 42)
  const g = Math.max(0, ((n >> 8) & 255) - 42)
  const b = Math.max(0, (n & 255) - 42)
  return `rgb(${r}, ${g}, ${b})`
}
