import { describe, expect, it } from 'vitest'
import { checkTyped, normalise } from '../check'
import { DAYS, PLAN } from './index'
import { TRACKS } from './tracks'
import { REPORTS } from './reports'

describe('question bank', () => {
  const all = TRACKS.flatMap((t) => t.tests.flatMap((d) => d.questions))

  it('has unique ids', () => {
    expect(new Set(all.map((q) => q.id)).size).toBe(all.length)
  })

  it('bases every question on a known report with a link', () => {
    for (const q of all) {
      expect(q.basis.length, q.id).toBeGreaterThan(0)
      for (const b of q.basis) {
        const r = REPORTS[b.report]
        expect(r, `${q.id} → ${b.report}`).toBeDefined()
        expect(r.url).toMatch(/^https:\/\//)
        if (b.kind === 'builds-to') expect(b.note, `${q.id} needs a note saying how it builds to the report`).toBeTruthy()
      }
    }
  })

  it('has a valid answer for every multiple-choice question', () => {
    for (const q of all) if (q.kind === 'mcq') {
      expect(q.options.length, q.id).toBe(4)
      expect(q.answer).toBeGreaterThanOrEqual(0)
      expect(q.answer).toBeLessThan(q.options.length)
    }
  })

  it('accepts the shown answer and the right examples, and refuses the wrong ones', () => {
    for (const q of all) if (q.kind === 'typed') {
      expect(checkTyped(q, q.answer), `${q.id}: its own answer`).toBe(true)
      for (const r of q.examples.right) expect(checkTyped(q, r), `${q.id} should accept: ${r}`).toBe(true)
      for (const w of q.examples.wrong) expect(checkTyped(q, w), `${q.id} should refuse: ${w}`).toBe(false)
    }
  })

  it('only lists days that are in the plan', () => {
    for (const d of DAYS) expect(PLAN.find((p) => p.day === d.day)?.title).toBe(d.title)
    for (const t of TRACKS) for (const d of t.tests) expect(t.plan.some((p) => p.day === d.day), `${t.id} ${d.day}`).toBe(true)
  })

  it('runs from easy to hard, with a real share of hard questions in every test', () => {
    for (const t of TRACKS)
      for (const d of t.tests) {
        const n = (l: string) => d.questions.filter((q) => q.level === l).length
        const where = `${t.id} ${d.day}`
        expect(n('easy'), where).toBeGreaterThan(0)
        expect(n('medium'), where).toBeGreaterThan(0)
        expect(n('hard') / d.questions.length, `${where}: at least 20% hard`).toBeGreaterThanOrEqual(0.2)
        expect(n('easy') / d.questions.length, `${where}: at most 45% easy`).toBeLessThanOrEqual(0.45)
      }
  })

  it('has unique track ids and a valid source link', () => {
    expect(new Set(TRACKS.map((t) => t.id)).size).toBe(TRACKS.length)
    for (const t of TRACKS) if (t.source.url) expect(t.source.url).toMatch(/^https:\/\//)
  })
})

describe('normalise', () => {
  it('tidies spaces, quotes, sudo and a trailing semicolon', () => {
    expect(normalise('  sudo  find / -name "*.log" ;')).toBe("find / -name '*.log'")
  })
  it('keeps an escaped semicolon', () => {
    expect(normalise('find . -exec rm {} \\;')).toBe('find . -exec rm {} \\;')
  })
})
