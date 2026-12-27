import { day01 } from './day01'
import { day02 } from './day02'
import type { Day, PlannedDay } from './types'

/** Days with a test. Add a new day here (and its file) as the plan goes on. */
export const DAYS: Day[] = [day01, day02]

/** The 14-day Linux fundamentals plan, the same as the README and the terminal labs. */
export const PLAN: PlannedDay[] = [
  { day: 1, title: 'Linux basics and filesystem navigation' },
  { day: 2, title: 'File operations, links and inodes' },
  { day: 3, title: 'Reading files' },
  { day: 4, title: 'Searching' },
  { day: 5, title: 'Permissions' },
  { day: 6, title: 'Users and groups' },
  { day: 7, title: 'Revision and practice' },
  { day: 8, title: 'Processes' },
  { day: 9, title: 'Services and logs' },
  { day: 10, title: 'Networking' },
  { day: 11, title: 'Disk and memory' },
  { day: 12, title: 'Package management' },
  { day: 13, title: 'Pipes and redirection' },
  { day: 14, title: 'Bash scripting' },
]

export const dayByNumber = (n: number) => DAYS.find((d) => d.day === n)
