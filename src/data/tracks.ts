import { DAYS, PLAN } from './index'
import type { Day, PlannedDay } from './types'

// testover is one place to test everything you are learning. A track is one subject; its tests
// come from one of the Studia apps or from a career goal. Add a track here, then its tests.

export interface Track {
  id: string
  name: string
  blurb: string
  color: string
  /** Where the topics come from: a Studia app or a goal. */
  source: { label: string; url?: string }
  /** What one test is called in this track: "Day" for a daily plan, "Test" otherwise. */
  unit: string
  tests: Day[]
  /** The planned tests, in order; ones without questions yet show as "coming next". */
  plan: PlannedDay[]
}

export const TRACKS: Track[] = [
  {
    id: 'linux',
    name: 'Linux and DevOps',
    blurb: 'A 32-day plan for the move into DevOps: 14 days of Linux, then Git, Docker, CI/CD, Jenkins, AWS, Terraform, Kubernetes, monitoring, Ansible and releases. Every test runs from easy to hard.',
    color: '#fb923c',
    source: { label: 'Career goal: DevOps engineer' },
    unit: 'Day',
    tests: DAYS,
    plan: PLAN,
  },
  {
    id: 'system-design',
    name: 'System design',
    blurb: 'Tests on the Structura topics you study: load balancers, caching, queues, databases at scale.',
    color: '#a78bfa',
    source: { label: 'From Structura', url: 'https://himanshu-mamgain.github.io/structura/' },
    unit: 'Test',
    tests: [],
    plan: [],
  },
  {
    id: 'databases',
    name: 'Databases and SQL',
    blurb: 'Tests on the Schemata lessons: SQL, indexes, transactions, the app-to-database layer.',
    color: '#38bdf8',
    source: { label: 'From Schemata', url: 'https://himanshu-mamgain.github.io/schemata/' },
    unit: 'Test',
    tests: [],
    plan: [],
  },
  {
    id: 'dsa',
    name: 'Data structures and algorithms',
    blurb: 'Tests on the DSA Atlas patterns: complexity, choosing the data structure, spotting the pattern.',
    color: '#34d399',
    source: { label: 'From DSA Atlas', url: 'https://himanshu-mamgain.github.io/dsa-atlas/' },
    unit: 'Test',
    tests: [],
    plan: [],
  },
]

export const trackById = (id: string | null | undefined) => TRACKS.find((t) => t.id === id)
export const testOf = (track: Track, n: number) => track.tests.find((t) => t.day === n)
