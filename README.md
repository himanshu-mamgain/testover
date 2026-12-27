# testover

Daily Linux and DevOps tests, part of [Studia](https://himanshu-mamgain.github.io/studia/).

**On the web: https://himanshu-mamgain.github.io/testover/** — one test a day, multiple choice and
typed commands, every question based on a real interview report (linked on the question), with charts
of your scores. Sign in with your Studia account to keep results on every device.

## In your terminal

Hands-on labs that grade what you do in a practice folder:

```bash
git clone https://github.com/himanshu-mamgain/testover.git
cd testover
./testover.sh start 1    # set up and read the tasks
cd sandbox/day01         # do the tasks here
../../testover.sh check 1
```

Get new days with `git pull`. Scores are saved locally in `results.log`.

| Day | Topic | Test |
|-----|-------|------|
| 1 | Filesystem navigation (web: Linux basics and filesystem navigation) | ready |
| 2 | File operations (web: file operations, links and inodes) | ready |
| 3 | Reading files | |
| 4 | Searching | |
| 5 | Permissions | |
| 6 | Users and groups | |
| 7 | Revision and practice | |
| 8 | Processes | |
| 9 | Services and logs | |
| 10 | Networking | |
| 11 | Disk and memory | |
| 12 | Package management | |
| 13 | Pipes and redirection | |
| 14 | Bash scripting | |

## Developing the website

```bash
npm install
npm run dev     # http://localhost:5173
npm test
```

See `CLAUDE.md` for how questions are added.
