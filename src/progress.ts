// Your results, kept in this browser (localStorage) and, when signed in, in your Studia account.
// Results only grow: each finished test is one attempt with its own id, so two devices merge
// by putting both lists together (merge.ts).

export interface Attempt {
  id: string
  /** The track (subject). Attempts saved before tracks existed have none: they are Linux. */
  track?: string
  /** The test's number within its track (the day, for a daily plan). */
  day: number
  /** When it was finished (ms since 1970). */
  at: number
  score: number
  total: number
  /** Ids of the questions answered wrongly. */
  wrong: string[]
  /** Right and total per topic: { "Links": [3, 4] }. */
  byTopic: Record<string, [number, number]>
}

/** A practice-bank flashcard you marked: "knew" it, or want to "review" it again. */
export interface Card {
  s: 'knew' | 'review'
  /** When you marked it (ms since 1970): the newest mark wins when devices merge. */
  at: number
}

export interface Progress {
  version: 1
  attempts: Attempt[]
  /** Practice-bank marks by question id. Missing in progress saved before the bank existed. */
  cards?: Record<string, Card>
}

const KEY = 'testover:progress:v1'
const empty = (): Progress => ({ version: 1, attempts: [], cards: {} })

function read(): Progress {
  try {
    const raw = localStorage.getItem(KEY)
    const p = raw ? (JSON.parse(raw) as Progress) : null
    return p?.version === 1 && Array.isArray(p.attempts) ? { ...p, cards: p.cards ?? {} } : empty()
  } catch {
    return empty()
  }
}

let current = read()
const listeners = new Set<() => void>()

export const getProgress = () => current

export function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function setProgress(next: Progress) {
  current = next
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // Private mode or full storage: keep it in memory for this visit.
  }
  listeners.forEach((l) => l())
}

export function addAttempt(attempt: Attempt) {
  setProgress({ ...current, attempts: [...current.attempts, attempt] })
}

export function markCard(id: string, s: Card['s']) {
  setProgress({ ...current, cards: { ...current.cards, [id]: { s, at: Date.now() } } })
}

/** Another tab changed it. */
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) {
      current = read()
      listeners.forEach((l) => l())
    }
  })
}

export const newId = () => (crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`)

export const trackOf = (a: Attempt) => a.track ?? 'linux'
export const attemptsOf = (p: Progress, track: string) => p.attempts.filter((a) => trackOf(a) === track)
export const pctOf = (a: Attempt) => (a.total ? Math.round((a.score / a.total) * 100) : 0)

/** Best percentage per test of one track, for the chart. */
export function bestByTest(p: Progress, track: string): Map<number, number> {
  const best = new Map<number, number>()
  for (const a of attemptsOf(p, track)) {
    const pct = a.total ? Math.round((a.score / a.total) * 100) : 0
    best.set(a.day, Math.max(best.get(a.day) ?? 0, pct))
  }
  return best
}
