import type { Basis } from './types'

/** The report asked this question, or a close variant. */
export const asked = (report: string, note?: string): Basis => ({ report, kind: 'asked', note })
/** You need this to answer a question the report asked; `note` says how. */
export const builds = (report: string, note: string): Basis => ({ report, kind: 'builds-to', note })
