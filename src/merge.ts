import type { Attempt, Progress } from './progress'

/** At most this many attempts are kept, newest first, so the account row stays small. */
export const MAX_ATTEMPTS = 1000

/** Put two copies together: every attempt from either, once, oldest first. */
export function mergeProgress(a: Progress, b: Progress | undefined): Progress {
  const byId = new Map<string, Attempt>()
  for (const x of [...a.attempts, ...(b?.attempts ?? [])]) byId.set(x.id, x)
  const attempts = [...byId.values()].sort((x, y) => x.at - y.at || x.id.localeCompare(y.id)).slice(-MAX_ATTEMPTS)
  return { version: 1, attempts }
}

/** The same data always gives the same text, so "has it changed?" is a string comparison. */
export const stable = (p: Progress) => JSON.stringify({ version: 1, attempts: p.attempts })
