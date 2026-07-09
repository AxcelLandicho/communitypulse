import { concernStatusMeta } from '../data/concerns.js'
import { proposalStatusMeta } from '../data/proposals.js'

// Notifications are derived from existing state — no separate event log.
// Each item: { id, date, text, to }. `id` is stable so "seen" tracking works.
export function buildNotifications(state, user) {
  if (!user) return []
  const items = []
  const supported = state.progress[user.id]?.supported ?? []

  // status movement on your own concern reports (everything after "submitted")
  for (const c of state.concerns) {
    if (c.ownerId !== user.id) continue
    for (const h of c.history) {
      if (h.status === 'submitted') continue
      items.push({
        id: `c-${c.id}-${h.status}`,
        date: h.date,
        text: `Your report “${c.title}” is now ${concernStatusMeta[h.status].label.toLowerCase()}.`,
        to: `/track/concern/${c.id}`,
      })
    }
  }

  // status movement on proposals you wrote or support
  for (const p of state.proposals) {
    const mine = p.ownerId === user.id
    const backed = supported.includes(p.id)
    if (!mine && !backed) continue
    for (const h of p.history) {
      if (h.status === 'submitted') continue
      items.push({
        id: `p-${p.id}-${h.status}`,
        date: h.date,
        text: `${mine ? 'Your proposal' : 'A proposal you support'} “${p.title}” is now ${proposalStatusMeta[h.status].label.toLowerCase()}.`,
        to: `/propose/${p.id}`,
      })
    }
    if (p.officialResponse) {
      items.push({
        id: `pr-${p.id}`,
        date: p.officialResponse.date,
        text: `${p.officialResponse.by} posted an official response on “${p.title}”.`,
        to: `/propose/${p.id}`,
      })
    }
  }

  // comments from others on your exchange posts
  for (const e of state.exchange) {
    if (e.ownerId !== user.id) continue
    for (const cm of e.comments ?? []) {
      if (cm.ownerId === user.id) continue
      items.push({
        id: `x-${e.id}-${cm.id}`,
        date: cm.date,
        text: `${cm.author} commented on your post “${e.title}”.`,
        to: '/exchange',
      })
    }
  }

  // the admin is the responding office: new reports and proposals arrive here
  if (user.role === 'admin') {
    for (const c of state.concerns) {
      items.push({
        id: `ac-${c.id}`,
        date: c.submittedAt,
        text: `New report filed: “${c.title}” (${c.category}).`,
        to: `/track/concern/${c.id}`,
      })
    }
    for (const p of state.proposals) {
      items.push({
        id: `ap-${p.id}`,
        date: p.submittedAt,
        text: `New proposal submitted: “${p.title}”.`,
        to: `/propose/${p.id}`,
      })
    }
  }

  return items.sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 12)
}
