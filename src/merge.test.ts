import { describe, expect, it } from 'vitest'
import { mergeProgress, stable } from './merge'
import type { Attempt } from './progress'

const at = (id: string, t: number, day = 1): Attempt => ({ id, day, at: t, score: 3, total: 5, wrong: [], byTopic: {} })

describe('mergeProgress', () => {
  it('keeps every attempt from both devices once, oldest first', () => {
    const phone = { version: 1 as const, attempts: [at('a', 1), at('c', 3)] }
    const laptop = { version: 1 as const, attempts: [at('b', 2), at('a', 1)] }
    expect(mergeProgress(phone, laptop).attempts.map((x) => x.id)).toEqual(['a', 'b', 'c'])
  })
  it('gives the same text either way round', () => {
    const x = { version: 1 as const, attempts: [at('a', 1)] }
    const y = { version: 1 as const, attempts: [at('b', 2, 2)] }
    expect(stable(mergeProgress(x, y))).toBe(stable(mergeProgress(y, x)))
  })
  it('works with no account copy yet', () => {
    expect(mergeProgress({ version: 1, attempts: [at('a', 1)] }, undefined).attempts).toHaveLength(1)
  })
})
