import { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react'
import A11yToggle from '../components/layout/A11yToggle.jsx'
import { seedConcerns } from '../data/concerns.js'
import { seedProposals } from '../data/proposals.js'
import { seedExchange } from '../data/exchange.js'
import { projects as seedProjects } from '../data/projects.js'
import { seedPartners } from '../data/partners.js'
import { translate } from '../i18n/translations.js'
import { todayISO } from '../utils/format.js'

const STORAGE_KEY = 'communitypulse-state-v7'

// Demo credentials (pilot runs entirely in the browser — passwords are stored
// locally and in plain text by design; a real deployment gets a real backend).
export const ADMIN_CREDENTIALS = { email: 'admin@communitypulse.org', password: 'admin123' }

const adminUser = {
  id: 'u-admin',
  name: 'Administrator',
  email: ADMIN_CREDENTIALS.email,
  password: ADMIN_CREDENTIALS.password,
  role: 'admin',
}

export function emptyProgress() {
  return {
    ph: { completed: [], scores: {} },
    sg: { completed: [], scores: {} },
    ba: { completed: [], scores: {} },
    supported: [],
    seenNotifs: [],
  }
}

const initialState = {
  users: [adminUser],
  currentUserId: null,
  progress: { 'u-admin': emptyProgress() },
  learnCountry: 'ph',
  concerns: seedConcerns,
  proposals: seedProposals,
  exchange: seedExchange,
  projects: seedProjects,
  partners: seedPartners,
  customLessons: [],
  removedLessonIds: [],
  a11y: { largeText: false, contrast: false }, // accessibility preferences
  lang: 'en', // UI language (nav + key labels)
  tourSeen: [], // user ids who have seen (or skipped) the onboarding tour
}

function load() {
  let state = initialState
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) state = { ...initialState, ...JSON.parse(raw) }
  } catch {
    state = initialState
  }
  // presenter shortcut: ?as=admin auto-signs-in the demo admin account
  try {
    const params = new URLSearchParams(window.location.search)
    if (params.get('as') === 'admin') state = { ...state, currentUserId: 'u-admin' }
  } catch {
    /* no-op */
  }
  return state
}

function userName(state) {
  return state.users.find((u) => u.id === state.currentUserId)?.name ?? 'Resident'
}

function reducer(state, action) {
  switch (action.type) {
    /* ---------------- auth & accounts ---------------- */
    case 'register': {
      const id = `u-${Date.now()}`
      const country = action.country ?? 'ph'
      const user = {
        id,
        name: action.name,
        email: action.email.toLowerCase(),
        password: action.password,
        region: country === 'ba' ? 'europe' : 'asia',
        role: 'user',
      }
      return {
        ...state,
        users: [...state.users, user],
        progress: { ...state.progress, [id]: emptyProgress() },
        currentUserId: id,
        learnCountry: country, // start on the chosen country's Learn track
      }
    }
    case 'login':
      return { ...state, currentUserId: action.userId }
    case 'logout':
      return { ...state, currentUserId: null }
    case 'admin-add-user': {
      const id = `u-${Date.now()}`
      const user = {
        id,
        name: action.name,
        email: action.email.toLowerCase(),
        password: action.password,
        role: action.role ?? 'user',
      }
      return {
        ...state,
        users: [...state.users, user],
        progress: { ...state.progress, [id]: emptyProgress() },
      }
    }
    case 'admin-remove-user': {
      const progress = { ...state.progress }
      delete progress[action.id]
      return {
        ...state,
        users: state.users.filter((u) => u.id !== action.id),
        progress,
        currentUserId: state.currentUserId === action.id ? null : state.currentUserId,
      }
    }

    /* ---------------- accessibility & language ---------------- */
    case 'set-a11y':
      return { ...state, a11y: { ...state.a11y, ...action.patch } }
    case 'set-lang':
      return { ...state, lang: action.lang }

    /* ---------------- onboarding tour ---------------- */
    case 'mark-tour-seen': {
      const uid = state.currentUserId
      if (!uid || (state.tourSeen ?? []).includes(uid)) return state
      return { ...state, tourSeen: [...(state.tourSeen ?? []), uid] }
    }
    case 'replay-tour': {
      const uid = state.currentUserId
      return { ...state, tourSeen: (state.tourSeen ?? []).filter((id) => id !== uid) }
    }

    /* ---------------- partner organizations (admin) ---------------- */
    case 'add-partner':
      return {
        ...state,
        partners: [
          ...state.partners,
          { id: `org-${Date.now()}`, name: action.name, kind: action.kind || 'Partner', country: action.country || 'all' },
        ],
      }
    case 'remove-partner':
      return { ...state, partners: state.partners.filter((o) => o.id !== action.id) }

    /* ---------------- learning ---------------- */
    case 'set-country':
      return { ...state, learnCountry: action.country }
    case 'mark-notifs-seen': {
      const uid = state.currentUserId
      if (!uid) return state
      const prog = state.progress[uid] ?? emptyProgress()
      return {
        ...state,
        progress: { ...state.progress, [uid]: { ...prog, seenNotifs: action.ids } },
      }
    }
    case 'complete-lesson': {
      const uid = state.currentUserId
      if (!uid) return state
      const prog = state.progress[uid] ?? emptyProgress()
      const track = prog[action.country] ?? { completed: [], scores: {} }
      const completed = track.completed.includes(action.lessonId)
        ? track.completed
        : [...track.completed, action.lessonId]
      return {
        ...state,
        progress: {
          ...state.progress,
          [uid]: {
            ...prog,
            [action.country]: {
              completed,
              scores: { ...track.scores, [action.lessonId]: action.score },
            },
          },
        },
      }
    }
    case 'admin-add-lesson':
      return { ...state, customLessons: [...state.customLessons, action.lesson] }
    case 'admin-remove-lesson': {
      if (state.customLessons.some((l) => l.id === action.id)) {
        return { ...state, customLessons: state.customLessons.filter((l) => l.id !== action.id) }
      }
      if (state.removedLessonIds.includes(action.id)) return state
      return { ...state, removedLessonIds: [...state.removedLessonIds, action.id] }
    }

    /* ---------------- concerns ---------------- */
    case 'add-concern': {
      const concern = {
        id: `c-${Date.now()}`,
        submittedAt: todayISO(),
        status: 'submitted',
        photoHue: '#5b6470',
        submittedBy: userName(state),
        ownerId: state.currentUserId,
        history: [{ status: 'submitted', date: todayISO(), note: 'Received via CommunityPulse.' }],
        ...action.concern,
      }
      return { ...state, concerns: [concern, ...state.concerns] }
    }
    case 'delete-concern':
      return { ...state, concerns: state.concerns.filter((c) => c.id !== action.id) }
    case 'advance-concern': {
      const order = ['submitted', 'under-review', 'in-progress', 'resolved']
      return {
        ...state,
        concerns: state.concerns.map((c) => {
          if (c.id !== action.id) return c
          const idx = order.indexOf(c.status)
          if (idx === -1 || idx === order.length - 1) return c
          const next = order[idx + 1]
          const notes = {
            'under-review': 'Being verified by the local community office.',
            'in-progress': 'Assigned; work has started.',
            resolved: 'Marked resolved by the responding office.',
          }
          return {
            ...c,
            status: next,
            history: [...c.history, { status: next, date: todayISO(), note: notes[next] }],
          }
        }),
      }
    }

    /* ---------------- proposals ---------------- */
    case 'add-proposal': {
      const proposal = {
        id: `p-${Date.now()}`,
        submittedAt: todayISO(),
        status: 'submitted',
        supports: 0,
        author: `${userName(state)}, via the guided builder`,
        ownerId: state.currentUserId,
        routedTo: action.routedTo || 'Local Community Council · San Isidro Community',
        outcome: null,
        linkedProjectId: null,
        history: [{ status: 'submitted', date: todayISO() }],
        ...action.proposal,
      }
      return { ...state, proposals: [proposal, ...state.proposals] }
    }
    case 'toggle-support': {
      const uid = state.currentUserId
      if (!uid) return state
      const prog = state.progress[uid] ?? emptyProgress()
      const has = prog.supported.includes(action.id)
      return {
        ...state,
        progress: {
          ...state.progress,
          [uid]: {
            ...prog,
            supported: has
              ? prog.supported.filter((id) => id !== action.id)
              : [...prog.supported, action.id],
          },
        },
        proposals: state.proposals.map((p) =>
          p.id === action.id ? { ...p, supports: Math.max(0, p.supports + (has ? -1 : 1)) } : p,
        ),
      }
    }
    case 'delete-proposal':
      return { ...state, proposals: state.proposals.filter((p) => p.id !== action.id) }
    case 'advance-proposal': {
      // Deciding-body action: move a proposal one step along its pipeline.
      const order = ['submitted', 'under-review', 'endorsed', 'adopted']
      return {
        ...state,
        proposals: state.proposals.map((p) => {
          if (p.id !== action.id) return p
          const idx = order.indexOf(p.status)
          if (idx === -1 || idx === order.length - 1) return p
          const next = order[idx + 1]
          return {
            ...p,
            status: next,
            outcome:
              next === 'adopted'
                ? action.outcome?.trim() ||
                  'Adopted by the deciding body — implementation will be posted on the project dashboard.'
                : p.outcome,
            history: [...p.history, { status: next, date: todayISO() }],
          }
        }),
      }
    }
    case 'respond-proposal':
      // Formal written reply from the office the proposal was routed to.
      return {
        ...state,
        proposals: state.proposals.map((p) =>
          p.id === action.id
            ? { ...p, officialResponse: { text: action.text, date: todayISO(), by: p.routedTo } }
            : p,
        ),
      }
    case 'reject-proposal':
      return {
        ...state,
        proposals: state.proposals.map((p) =>
          p.id === action.id
            ? {
                ...p,
                status: 'not-adopted',
                history: [...p.history, { status: 'not-adopted', date: todayISO(), note: action.note }],
              }
            : p,
        ),
      }

    /* ---------------- projects (implementing office) ---------------- */
    case 'update-project':
      return {
        ...state,
        projects: state.projects.map((p) => (p.id === action.id ? { ...p, ...action.patch } : p)),
      }
    case 'add-project-update':
      return {
        ...state,
        projects: state.projects.map((p) =>
          p.id === action.id
            ? { ...p, updates: [...p.updates, { date: todayISO(), note: action.note }] }
            : p,
        ),
      }

    /* ---------------- exchange ---------------- */
    case 'add-exchange': {
      const entry = {
        id: `x-${Date.now()}`,
        postedAt: todayISO(),
        author: userName(state),
        ownerId: state.currentUserId,
        ...action.entry,
      }
      return { ...state, exchange: [entry, ...state.exchange] }
    }
    case 'delete-exchange':
      return { ...state, exchange: state.exchange.filter((e) => e.id !== action.id) }
    case 'heart-exchange': {
      const uid = state.currentUserId
      if (!uid) return state
      return {
        ...state,
        exchange: state.exchange.map((e) => {
          if (e.id !== action.id) return e
          const heartedBy = e.heartedBy ?? []
          return {
            ...e,
            heartedBy: heartedBy.includes(uid)
              ? heartedBy.filter((id) => id !== uid)
              : [...heartedBy, uid],
          }
        }),
      }
    }
    case 'comment-exchange': {
      const comment = {
        id: `cm-${Date.now()}`,
        text: action.text,
        author: userName(state),
        ownerId: state.currentUserId,
        date: todayISO(),
      }
      return {
        ...state,
        exchange: state.exchange.map((e) =>
          e.id === action.id ? { ...e, comments: [...(e.comments ?? []), comment] } : e,
        ),
      }
    }
    case 'delete-comment':
      return {
        ...state,
        exchange: state.exchange.map((e) =>
          e.id === action.entryId
            ? { ...e, comments: (e.comments ?? []).filter((c) => c.id !== action.commentId) }
            : e,
        ),
      }

    /* ---------------- misinformation flags ---------------- */
    case 'flag-exchange': {
      const uid = state.currentUserId
      if (!uid) return state
      return {
        ...state,
        exchange: state.exchange.map((e) => {
          if (e.id !== action.id) return e
          const flags = e.flags ?? []
          if (flags.some((f) => f.userId === uid)) return e // already flagged
          return {
            ...e,
            flags: [...flags, { userId: uid, by: userName(state), reason: action.reason, date: todayISO() }],
          }
        }),
      }
    }
    case 'unflag-exchange': {
      // A user withdraws their own flag.
      const uid = state.currentUserId
      if (!uid) return state
      return {
        ...state,
        exchange: state.exchange.map((e) =>
          e.id === action.id
            ? { ...e, flags: (e.flags ?? []).filter((f) => f.userId !== uid) }
            : e,
        ),
      }
    }
    case 'clear-flags-exchange': // admin reviewed and cleared the flags
      return {
        ...state,
        exchange: state.exchange.map((e) => (e.id === action.id ? { ...e, flags: [] } : e)),
      }

    case 'reset-demo':
      return initialState
    default:
      return state
  }
}

const AppStateContext = createContext(null)
const ToastContext = createContext(null)

export function AppStateProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, load)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  // Accessibility mode: toggle classes on <html> so larger text / higher
  // contrast apply app-wide, including the public landing and login pages.
  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('a11y-large', !!state.a11y?.largeText)
    root.classList.toggle('a11y-contrast', !!state.a11y?.contrast)
  }, [state.a11y])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(t)
  }, [toast])

  const value = useMemo(() => ({ state, dispatch }), [state])

  return (
    <AppStateContext.Provider value={value}>
      <ToastContext.Provider value={setToast}>
        {children}
        <A11yToggle />
        {toast && (
          <div className="toast" role="status">
            <span>✓</span> {toast}
          </div>
        )}
      </ToastContext.Provider>
    </AppStateContext.Provider>
  )
}

export function useAppState() {
  const ctx = useContext(AppStateContext)
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider')
  return ctx
}

// Returns t(key) bound to the current UI language.
export function useT() {
  const { state } = useAppState()
  const lang = state.lang ?? 'en'
  return (key) => translate(lang, key)
}

export function useCurrentUser() {
  const { state } = useAppState()
  return state.users.find((u) => u.id === state.currentUserId) ?? null
}

export function useToast() {
  return useContext(ToastContext)
}
