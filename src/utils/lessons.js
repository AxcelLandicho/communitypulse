import { lessons as builtinLessons } from '../data/lessons.js'
import { emptyProgress } from '../context/AppState.jsx'

// Visible lessons = built-in minus admin-removed, plus admin-created,
// ordered. Everything that lists or gates lessons goes through this.
export function getLessons(state) {
  return builtinLessons
    .filter((l) => !state.removedLessonIds.includes(l.id))
    .concat(state.customLessons)
    .sort((a, b) => a.order - b.order)
}

// Progress for the signed-in user on one country track.
export function getTrackProgress(state, country) {
  const prog = state.progress[state.currentUserId] ?? emptyProgress()
  return prog[country] ?? { completed: [], scores: {} }
}

// A lesson unlocks when the one before it (in visible order) is completed
// on the active country track.
export function isUnlocked(lessonList, index, trackProgress) {
  if (index <= 0) return true
  return trackProgress.completed.includes(lessonList[index - 1].id)
}
