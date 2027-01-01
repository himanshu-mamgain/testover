import index from './bank/index.json'

// The practice bank: DevOps interview questions with answers from
// https://github.com/NotHarshhaa/DevOps-Interview-Questions (MIT, per its README; notice in
// public/licenses/). Unlike the tests, these are a study list, not questions from interview
// reports. Made by scripts/bank.mjs; each topic loads only when you open it.

export interface BankQuestion {
  id: string
  q: string
  a: string
}

export interface BankTopic {
  id: string
  name: string
  count: number
  url: string
}

export const BANK = index as { source: string; commit: string; licence: string; topics: BankTopic[] }
export const BANK_TOTAL = BANK.topics.reduce((s, t) => s + t.count, 0)
export const bankTopic = (id: string | null) => BANK.topics.find((t) => t.id === id)

const files = import.meta.glob<{ default: BankQuestion[] }>(['./bank/*.json', '!./bank/index.json'])

export async function loadTopic(id: string): Promise<BankQuestion[]> {
  const load = files[`./bank/${id}.json`]
  return load ? (await load()).default : []
}
