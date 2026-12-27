import { day01 } from './day01'
import { day02 } from './day02'
import { day03 } from './day03'
import { day04 } from './day04'
import { day05 } from './day05'
import { day06 } from './day06'
import { day07 } from './day07'
import { day08 } from './day08'
import { day09 } from './day09'
import { day10 } from './day10'
import { day11 } from './day11'
import { day12 } from './day12'
import { day13 } from './day13'
import { day14 } from './day14'
import type { Day, PlannedDay } from './types'

/** The Linux and DevOps track's tests. Add a new day here (and its file) as the plan goes on. */
export const DAYS: Day[] = [day01, day02, day03, day04, day05, day06, day07, day08, day09, day10, day11, day12, day13, day14]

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
