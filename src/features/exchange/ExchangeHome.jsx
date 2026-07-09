import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { exchangeTopics, comparisonPrompts } from '../../data/exchange.js'
import { useAppState, useCurrentUser, useToast } from '../../context/AppState.jsx'
import { formatDate, initials } from '../../utils/format.js'
import { IconFlag } from '../../components/layout/icons.jsx'

const views = [
  { id: 'all', label: 'All posts' },
  { id: 'mine', label: 'My posts' },
  { id: 'liked', label: 'Liked posts' },
]

const regions = [
  { id: 'all', label: 'All regions' },
  { id: 'asia', label: 'Asia' },
  { id: 'europe', label: 'Europe' },
]

export default function ExchangeHome() {
  const { state, dispatch } = useAppState()
  const user = useCurrentUser()
  const toast = useToast()

  const [view, setView] = useState('all')
  const [topic, setTopic] = useState('all')
  const [region, setRegion] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    topic: exchangeTopics[0].id,
    region: 'asia',
    community: '',
    title: '',
    body: '',
    lesson: '',
  })
  const [error, setError] = useState('')

  const feed = useMemo(() => {
    return state.exchange
      .filter((e) => topic === 'all' || e.topic === topic)
      .filter((e) => region === 'all' || e.region === region)
      .filter((e) => {
        if (view === 'mine') return e.ownerId === user.id
        if (view === 'liked') return (e.heartedBy ?? []).includes(user.id)
        return true
      })
      .slice()
      .sort((a, b) => (a.postedAt < b.postedAt ? 1 : -1))
  }, [state.exchange, topic, region, view, user.id])

  const prompt = comparisonPrompts.find((p) => p.topic === topic)

  // modal behavior: lock page scroll and close on Escape while composing
  useEffect(() => {
    if (!showForm) return
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') setShowForm(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [showForm])

  function submit(e) {
    e.preventDefault()
    if (form.community.trim().length < 3 || form.title.trim().length < 8 || form.body.trim().length < 40) {
      setError('Fill in your community, a clear title, and at least a short paragraph on how you do it.')
      return
    }
    dispatch({ type: 'add-exchange', entry: { ...form } })
    setTopic(form.topic)
    setView('all')
    setShowForm(false)
    setForm({ ...form, community: '', title: '', body: '', lesson: '' })
    setError('')
    toast('Posted to the exchange board.')
  }

  const emptyCopy =
    view === 'mine'
      ? 'You haven’t posted yet — share how your community does something.'
      : view === 'liked'
        ? 'No liked posts yet — tap the heart on posts worth keeping.'
        : 'No posts under this topic yet — post the first one.'

  return (
    <>
      <header className="page-head page-head-exchange">
        <div className="exchange-poles" aria-hidden="true">
          <span>🌏</span>
          <span className="pole-arrow">⇄</span>
          <span>🌍</span>
        </div>
        <div className="page-eyebrow">Woven through the journey · Two continents, one board</div>
        <h1 className="page-title">Europe–Asia Exchange</h1>
        <div className="exchange-meta">
          {state.exchange.length} practices · {new Set(state.exchange.map((e) => e.community)).size}{' '}
          communities · {exchangeTopics.length} topics
        </div>
        <div style={{ marginTop: 14 }}>
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            + Post how your community does it
          </button>
        </div>
      </header>

      {showForm &&
        createPortal(
        <div
          className="modal-scrim"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowForm(false)
          }}
        >
          <form onSubmit={submit} className="modal" role="dialog" aria-modal="true" aria-label="Post to the exchange board" noValidate>
            <div className="modal-head">
              <div>
                <div className="modal-title">Post how your community does it</div>
                <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)', marginTop: 2 }}>
                  Describe the practice so a community on the other continent could copy it.
                </p>
              </div>
              <button type="button" className="modal-close" aria-label="Close" onClick={() => setShowForm(false)}>
                ✕
              </button>
            </div>
          <div className="grid-2">
            <div className="field">
              <label className="field-label" htmlFor="x-topic">Topic</label>
              <select id="x-topic" className="select" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}>
                {exchangeTopics.map((t) => (
                  <option key={t.id} value={t.id}>{t.label}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label className="field-label" htmlFor="x-region">Region</label>
              <select id="x-region" className="select" value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })}>
                <option value="asia">Asia</option>
                <option value="europe">Europe</option>
              </select>
            </div>
          </div>
          <div className="grid-2">
            <div className="field">
              <label className="field-label" htmlFor="x-community">Your community</label>
              <input id="x-community" className="input" placeholder="e.g. Malanday Community, Philippines" value={form.community} onChange={(e) => setForm({ ...form, community: e.target.value })} />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="x-title">Title — “how we do X”</label>
              <input id="x-title" className="input" placeholder="e.g. Our youth council posts its budget at the community hall" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
          </div>
          <div className="field">
            <label className="field-label" htmlFor="x-body">How it works</label>
            <textarea id="x-body" className="textarea" placeholder="Describe the practice so another community could copy it…" value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} />
          </div>
          <div className="field">
            <label className="field-label" htmlFor="x-lesson">The transferable lesson (one sentence)</label>
            <input id="x-lesson" className="input" placeholder="What should a community on the other continent take from this?" value={form.lesson} onChange={(e) => setForm({ ...form, lesson: e.target.value })} />
          </div>
            {error && <div className="field-error" style={{ marginBottom: 10 }}>{error}</div>}
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">Post to the board</button>
            </div>
          </form>
        </div>,
        document.body,
      )}

      <div className="feed-layout">
        <aside className="feed-side">
          <div className="card filter-card">
            <div className="filter-group">
              <div className="filter-title">View</div>
              {views.map((v) => (
                <button
                  key={v.id}
                  className={`filter-item${view === v.id ? ' active' : ''}`}
                  aria-pressed={view === v.id}
                  onClick={() => setView(v.id)}
                >
                  {v.label}
                  {view === v.id && <span aria-hidden="true">✓</span>}
                </button>
              ))}
            </div>

            <div className="filter-group">
              <div className="filter-title">Region</div>
              {regions.map((r) => (
                <button
                  key={r.id}
                  className={`filter-item${region === r.id ? ' active' : ''}`}
                  aria-pressed={region === r.id}
                  onClick={() => setRegion(r.id)}
                >
                  {r.label}
                  {region === r.id && <span aria-hidden="true">✓</span>}
                </button>
              ))}
            </div>

            <div className="filter-group">
              <div className="filter-title">Topic</div>
              <button
                className={`filter-item${topic === 'all' ? ' active' : ''}`}
                aria-pressed={topic === 'all'}
                onClick={() => setTopic('all')}
              >
                All topics
                {topic === 'all' && <span aria-hidden="true">✓</span>}
              </button>
              {exchangeTopics.map((t) => (
                <button
                  key={t.id}
                  className={`filter-item${topic === t.id ? ' active' : ''}`}
                  aria-pressed={topic === t.id}
                  onClick={() => setTopic(t.id)}
                >
                  {t.label}
                  {topic === t.id && <span aria-hidden="true">✓</span>}
                </button>
              ))}
            </div>

            {(view !== 'all' || topic !== 'all' || region !== 'all') && (
              <button
                className="btn btn-secondary btn-sm"
                style={{ width: '100%', marginTop: 4 }}
                onClick={() => {
                  setView('all')
                  setTopic('all')
                  setRegion('all')
                }}
              >
                Clear filters
              </button>
            )}
          </div>

        </aside>

        <div className="feed" style={{ maxWidth: 'none', margin: 0 }}>
          {prompt && (
            <div className="card" style={{ background: 'var(--aqua-wash)', borderColor: 'rgba(15,138,96,0.3)', marginBottom: 16 }}>
              <div style={{ fontSize: 'var(--fs-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--aqua-deep)', marginBottom: 6 }}>
                Cross-region prompt
              </div>
              <p style={{ fontSize: 'var(--fs-sm)', fontWeight: 550 }}>{prompt.prompt}</p>
            </div>
          )}

          {feed.length === 0 ? (
            <div className="empty">{emptyCopy}</div>
          ) : (
            feed.map((e) => <ExchangeCard key={e.id} entry={e} />)
          )}
        </div>
      </div>
    </>
  )
}

function ExchangeCard({ entry }) {
  const { dispatch } = useAppState()
  const user = useCurrentUser()
  const toast = useToast()
  const [showComments, setShowComments] = useState(false)
  const [draft, setDraft] = useState('')

  const hearts = entry.heartedBy ?? []
  const hearted = hearts.includes(user.id)
  const comments = entry.comments ?? []
  const flags = entry.flags ?? []
  const iFlagged = flags.some((f) => f.userId === user.id)
  const isOwner = entry.ownerId === user.id
  const canDelete = isOwner || user.role === 'admin'
  const topicLabel = exchangeTopics.find((t) => t.id === entry.topic)?.label

  function postComment(e) {
    e.preventDefault()
    if (draft.trim().length < 2) return
    dispatch({ type: 'comment-exchange', id: entry.id, text: draft.trim() })
    setDraft('')
    setShowComments(true)
  }

  function toggleFlag() {
    if (iFlagged) {
      dispatch({ type: 'unflag-exchange', id: entry.id })
      toast('Flag withdrawn.')
      return
    }
    const reason = window.prompt(
      'Flag this post as misinformation. Briefly, what is inaccurate or misleading? (An admin reviews every flag.)',
    )
    if (!reason || reason.trim().length < 4) {
      toast('Not flagged — a short reason is required.')
      return
    }
    dispatch({ type: 'flag-exchange', id: entry.id, reason: reason.trim() })
    toast('Flagged for review — thanks for keeping the exchange accurate.')
  }

  return (
    <article className={`card post-card region-${entry.region}`}>
      <div className="post-head">
        <span className="post-ava" aria-hidden="true">
          {initials(entry.community)}
        </span>
        <div className="post-who">
          <div className="post-community">{entry.community}</div>
          <div className="post-byline">
            {entry.author} · {formatDate(entry.postedAt)}
            {entry.ownerId === user.id && <span className="tag" style={{ marginLeft: 8 }}>Your post</span>}
          </div>
        </div>
        <div className="post-chips">
          <span className={`flag-chip ${entry.region === 'asia' ? 'asia' : 'europe'}`}>
            {entry.region === 'asia' ? 'Asia' : 'Europe'}
          </span>
          {topicLabel && <span className="tag">{topicLabel}</span>}
        </div>
      </div>

      <h3 className="post-title">{entry.title}</h3>
      <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--ink-secondary)', marginBottom: 12 }}>{entry.body}</p>
      {entry.lesson && <blockquote className="post-lesson">{entry.lesson}</blockquote>}

      <div className="post-actions">
        <button
          className={`heart-btn${hearted ? ' active' : ''}`}
          aria-pressed={hearted}
          onClick={() => dispatch({ type: 'heart-exchange', id: entry.id })}
        >
          {hearted ? '❤️' : '🤍'} {hearts.length}
        </button>
        <button className="heart-btn" onClick={() => setShowComments(!showComments)} aria-expanded={showComments}>
          💬 {comments.length}
        </button>
        {!isOwner && (
          <button
            className={`heart-btn${iFlagged ? ' flagged' : ''}`}
            onClick={toggleFlag}
            title={iFlagged ? 'Withdraw your flag' : 'Flag as misinformation'}
          >
            <IconFlag /> {iFlagged ? 'Flagged' : 'Flag'}
          </button>
        )}
        {(canDelete || flags.length > 0) && user.role === 'admin' && flags.length > 0 && (
          <span className="pill pill-critical" style={{ marginLeft: 4 }}>
            <span className="pill-dot" aria-hidden="true" /> {flags.length} flag{flags.length === 1 ? '' : 's'}
          </span>
        )}
        {canDelete && (
          <button
            className="heart-btn"
            style={{ marginLeft: 'auto' }}
            onClick={() => {
              if (window.confirm('Delete this post? This cannot be undone.')) {
                dispatch({ type: 'delete-exchange', id: entry.id })
                toast('Post deleted.')
              }
            }}
          >
            🗑 Delete
          </button>
        )}
      </div>

      {showComments && (
        <div className="comments">
          {comments.length === 0 && (
            <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)' }}>
              No comments yet — ask how this would work in your community.
            </p>
          )}
          {comments.map((c) => (
            <div key={c.id} className="comment">
              <div className="comment-meta">
                <strong>{c.author}</strong> · {formatDate(c.date)}
                {(c.ownerId === user.id || user.role === 'admin') && (
                  <button
                    className="comment-delete"
                    aria-label="Delete comment"
                    onClick={() => dispatch({ type: 'delete-comment', entryId: entry.id, commentId: c.id })}
                  >
                    ✕
                  </button>
                )}
              </div>
              <p>{c.text}</p>
            </div>
          ))}
          <form onSubmit={postComment} style={{ display: 'flex', gap: 8, marginTop: 10 }}>
            <input
              className="input"
              placeholder="Add a comment…"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              aria-label={`Comment on ${entry.title}`}
            />
            <button type="submit" className="btn btn-primary btn-sm" disabled={draft.trim().length < 2}>
              Post
            </button>
          </form>
        </div>
      )}
    </article>
  )
}
