import type { Question, Typed } from './data/types'

/**
 * Tidy a typed answer before matching it: trim, squeeze spaces, treat " and ' the same,
 * drop a leading "$ " or "sudo " and a trailing ";". So `  sudo  find / -name "*.log" ;`
 * becomes `find / -name '*.log'`.
 */
export function normalise(raw: string): string {
  let s = raw.trim().replace(/\s+/g, ' ').replace(/["“”‘’]/g, "'")
  s = s.replace(/^\$ /, '').replace(/^sudo /, '').replace(/(?<!\\)\s*;$/, '')
  return s.trim()
}

export function checkTyped(q: Typed, raw: string): boolean {
  const s = normalise(raw)
  if (!s) return false
  return q.accept.some((re) => new RegExp(`^(?:${re.source})$`, re.flags).test(s))
}

export function isCorrect(q: Question, answer: number | string | undefined): boolean {
  if (answer === undefined) return false
  return q.kind === 'mcq' ? answer === q.answer : checkTyped(q, String(answer))
}
