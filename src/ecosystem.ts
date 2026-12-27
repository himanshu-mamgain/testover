// The Studia apps. The source of truth is ecosystem.json in the studia repo: change it there
// first, then here and in Structura, Schemata and DSA Atlas.
export const ECOSYSTEM_NAME = 'Studia'
export const STUDIA_HOME = 'https://himanshu-mamgain.github.io/studia/'

export interface StudiaApp {
  id: string
  name: string
  tagline: string
  color: string
  url: string
}

export const APPS: StudiaApp[] = [
  { id: 'structura', name: 'Structura', tagline: 'System design you can see working', color: '#a78bfa', url: 'https://himanshu-mamgain.github.io/structura' },
  { id: 'dsa-atlas', name: 'DSA Atlas', tagline: 'DSA notes: brute force → optimal, complexity, revision', color: '#34d399', url: 'https://himanshu-mamgain.github.io/dsa-atlas' },
  { id: 'schemata', name: 'Schemata', tagline: 'Databases: real SQL in your browser, interview questions, a roadmap', color: '#38bdf8', url: 'https://himanshu-mamgain.github.io/schemata' },
  { id: 'testover', name: 'testover', tagline: 'Daily DevOps tests from real interview questions', color: '#fb923c', url: 'https://himanshu-mamgain.github.io/testover' },
]
