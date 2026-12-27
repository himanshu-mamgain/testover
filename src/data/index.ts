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
import { day15 } from './day15'
import { day16 } from './day16'
import { day17 } from './day17'
import { day18 } from './day18'
import { day19 } from './day19'
import { day20 } from './day20'
import { day21 } from './day21'
import { day22 } from './day22'
import { day23 } from './day23'
import { day24 } from './day24'
import { day25 } from './day25'
import { day26 } from './day26'
import { day27 } from './day27'
import { day28 } from './day28'
import { day29 } from './day29'
import { day30 } from './day30'
import { day31 } from './day31'
import { day32 } from './day32'
import type { Day, PlannedDay } from './types'

/** The Linux and DevOps track's tests. Add a new day here (and its file) as the plan goes on. */
export const DAYS: Day[] = [
  day01,
  day02,
  day03,
  day04,
  day05,
  day06,
  day07,
  day08,
  day09,
  day10,
  day11,
  day12,
  day13,
  day14,
  day15,
  day16,
  day17,
  day18,
  day19,
  day20,
  day21,
  day22,
  day23,
  day24,
  day25,
  day26,
  day27,
  day28,
  day29,
  day30,
  day31,
  day32,
]

/** The plan: days 1–14 Linux fundamentals, days 15–32 the DevOps tools. Same titles as the README. */
export const PLAN: PlannedDay[] = [
  { day: 1, title: 'Linux basics and filesystem navigation' },
  { day: 2, title: 'File operations, links and inodes' },
  { day: 3, title: 'Reading and editing files' },
  { day: 4, title: 'Searching' },
  { day: 5, title: 'Permissions' },
  { day: 6, title: 'Users and groups' },
  { day: 7, title: 'Revision and practice' },
  { day: 8, title: 'Processes' },
  { day: 9, title: 'Services and logs' },
  { day: 10, title: 'Networking and file transfer' },
  { day: 11, title: 'Disk and memory' },
  { day: 12, title: 'Package management' },
  { day: 13, title: 'Pipes, redirection and text processing' },
  { day: 14, title: 'Environment, Bash scripting and cron' },
  { day: 15, title: 'Git basics' },
  { day: 16, title: 'Git in a team' },
  { day: 17, title: 'Docker images' },
  { day: 18, title: 'Docker containers, volumes and Compose' },
  { day: 19, title: 'CI/CD and GitHub Actions' },
  { day: 20, title: 'Jenkins pipelines' },
  { day: 21, title: 'Revision: Git, Docker and CI' },
  { day: 22, title: 'AWS core: IAM, EC2 and S3' },
  { day: 23, title: 'AWS networking: VPC and load balancers' },
  { day: 24, title: 'Terraform basics' },
  { day: 25, title: 'Terraform in a team' },
  { day: 26, title: 'Kubernetes basics' },
  { day: 27, title: 'Kubernetes networking and config' },
  { day: 28, title: 'Kubernetes troubleshooting and scaling' },
  { day: 29, title: 'Monitoring and logging' },
  { day: 30, title: 'Ansible and configuration management' },
  { day: 31, title: 'Releases and incidents' },
  { day: 32, title: 'Final revision: real scenarios' },
]
