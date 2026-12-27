/** A real interview report: who asked it, where it was reported, and a link to the report. */
export interface Report {
  company: string
  role?: string
  /** Where the candidate reported it: Glassdoor, LeetCode Discuss, a candidate's write-up… */
  source: string
  url: string
  /** When it was reported or posted, if the source says (YYYY-MM-DD or YYYY-MM). */
  date?: string
  /** The questions as reported (short, in the report's own words where it gives them). */
  asked: string[]
}

/**
 * Why a question is in the test. "asked": the report asked this (or a close variant).
 * "builds-to": you need this to answer a question the report asked, and `note` says how.
 */
export interface Basis {
  report: string
  kind: 'asked' | 'builds-to'
  note?: string
}

/** How hard a question is. Every test runs easy → medium → hard and has a real share of hard ones. */
export type Level = 'easy' | 'medium' | 'hard'

export const LEVELS: Level[] = ['easy', 'medium', 'hard']

interface Base {
  id: string
  /** Short topic label, used for the per-topic chart on the results page. */
  topic: string
  level: Level
  prompt: string
  /** Shown after answering: why the answer is right, in plain words. */
  explain: string
  /** The line to say in the interview. */
  sayThis?: string
  basis: Basis[]
}

export interface Mcq extends Base {
  kind: 'mcq'
  options: string[]
  answer: number
}

export interface Typed extends Base {
  kind: 'typed'
  /** Placeholder for the input box, e.g. "a command". */
  placeholder?: string
  /** The answer to show. */
  answer: string
  /** Answers that count, after normalising (see check.ts). Matched as whole-string patterns. */
  accept: RegExp[]
  /** Checked by the tests: each `right` must pass and each `wrong` must fail. */
  examples: { right: string[]; wrong: string[] }
}

export type Question = Mcq | Typed

export interface Day {
  day: number
  title: string
  summary: string
  questions: Question[]
}

export interface PlannedDay {
  day: number
  title: string
}
