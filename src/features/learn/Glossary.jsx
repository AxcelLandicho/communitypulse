import { useMemo, useState } from 'react'
import { glossary, glossaryRegions } from '../../data/glossary.js'

const categories = ['All', ...new Set(glossary.map((g) => g.category))]

const regionMeta = {
  ph: { label: 'Philippines', cls: 'flag-chip asia' },
  sg: { label: 'Singapore', cls: 'flag-chip asia' },
  ba: { label: 'Bosnia & Herzegovina', cls: 'flag-chip europe' },
  general: { label: 'Everywhere', cls: 'tag' },
}

const regionGroups = [...new Set(glossaryRegions.map((r) => r.group).filter(Boolean))]

export default function Glossary() {
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('All')
  const [region, setRegion] = useState('all')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return glossary.filter(
      (g) =>
        (cat === 'All' || g.category === cat) &&
        (region === 'all' || g.region === region || g.region === 'general') &&
        (!q || g.term.toLowerCase().includes(q) || g.plain.toLowerCase().includes(q)),
    )
  }, [query, cat, region])

  const counts = {
    ph: glossary.filter((g) => g.region === 'ph').length,
    sg: glossary.filter((g) => g.region === 'sg').length,
    ba: glossary.filter((g) => g.region === 'ba').length,
    general: glossary.filter((g) => g.region === 'general').length,
  }

  return (
    <>
      <header className="page-head page-head-center">
        <div className="page-head-kicker" aria-hidden="true">
          <span>📖</span>
          <span>🗣️</span>
          <span>💬</span>
        </div>
        <div className="page-eyebrow">Part of the Learn classroom</div>
        <h1 className="page-title">Local-governance glossary</h1>
        <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)', marginTop: 10 }}>
          {counts.ph} Philippine · {counts.sg} Singaporean · {counts.ba} Bosnian · {counts.general}{' '}
          shared terms
        </p>
      </header>

      <div style={{ display: 'flex', gap: 10, marginBottom: 6, flexWrap: 'wrap', alignItems: 'center' }}>
        <input
          className="input"
          style={{ maxWidth: 300 }}
          placeholder="Search a term…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search glossary"
        />
        <select
          className="select"
          style={{ width: 'auto' }}
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          aria-label="Filter by region"
        >
          <option value="all">All regions</option>
          {regionGroups.map((group) => (
            <optgroup key={group} label={group}>
              {glossaryRegions
                .filter((r) => r.group === group)
                .map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.label}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
      </div>

      <div className="tabs">
        {categories.map((c) => (
          <button key={c} className={`tab${cat === c ? ' active' : ''}`} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty">No terms match “{query}”.</div>
      ) : (
        <div className="grid-2">
          {filtered.map((g) => {
            const meta = regionMeta[g.region]
            return (
              <div key={g.term} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'flex-start' }}>
                  <h2 style={{ fontSize: 'var(--fs-base)' }}>{g.term}</h2>
                  <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                    <span className={meta.cls}>{meta.label}</span>
                    <span className="tag">{g.category}</span>
                  </div>
                </div>
                <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--ink-secondary)', marginTop: 6 }}>{g.plain}</p>
              </div>
            )
          })}
        </div>
      )}
    </>
  )
}
