# testover

Tests for everything you are learning, part of [Studia](https://himanshu-mamgain.github.io/studia/).

**On the web: https://himanshu-mamgain.github.io/testover/** — tests in tracks (Linux and DevOps,
system design from Structura, databases from Schemata, DSA from DSA Atlas), multiple choice and
typed answers, every question based on a real interview report (linked on the question), with charts
of your scores. Sign in with your Studia account to keep results on every device.

**Practice bank**: 2,150 DevOps interview questions with answers as flashcards, from
[NotHarshhaa/DevOps-Interview-Questions](https://github.com/NotHarshhaa/DevOps-Interview-Questions) (MIT). Mark each
*Knew it* or *Review again*; cards to review come back after the new ones. Refresh with `node scripts/bank.mjs <clone>`.

**Install it** on a tablet, phone or computer: tap **Install** in the top bar. On an iPad or iPhone, open the
site in Safari, tap Share, then **Add to Home Screen**. The installed app opens full screen and works offline.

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

The Linux and DevOps track: 32 days, 14 of Linux then the DevOps tools. All are on the web, and every test runs from easy to hard; the terminal has labs for days 1 and 2.

| Day | Topic | Web | Lab |
|-----|-------|-----|-----|
| 1 | Linux basics and filesystem navigation | ready | ready |
| 2 | File operations, links and inodes | ready | ready |
| 3 | Reading and editing files | ready | |
| 4 | Searching | ready | |
| 5 | Permissions | ready | |
| 6 | Users and groups | ready | |
| 7 | Revision and practice | ready | |
| 8 | Processes | ready | |
| 9 | Services and logs | ready | |
| 10 | Networking and file transfer | ready | |
| 11 | Disk and memory | ready | |
| 12 | Package management | ready | |
| 13 | Pipes, redirection and text processing | ready | |
| 14 | Environment, Bash scripting and cron | ready | |
| 15 | Git basics | ready | |
| 16 | Git in a team | ready | |
| 17 | Docker images | ready | |
| 18 | Docker containers, volumes and Compose | ready | |
| 19 | CI/CD and GitHub Actions | ready | |
| 20 | Jenkins pipelines | ready | |
| 21 | Revision: Git, Docker and CI | ready | |
| 22 | AWS core: IAM, EC2 and S3 | ready | |
| 23 | AWS networking: VPC and load balancers | ready | |
| 24 | Terraform basics | ready | |
| 25 | Terraform in a team | ready | |
| 26 | Kubernetes basics | ready | |
| 27 | Kubernetes networking and config | ready | |
| 28 | Kubernetes troubleshooting and scaling | ready | |
| 29 | Monitoring and logging | ready | |
| 30 | Ansible and configuration management | ready | |
| 31 | Releases and incidents | ready | |
| 32 | Final revision: real scenarios | ready | |

## Developing the website

```bash
npm install
npm run dev     # http://localhost:5173
npm test
```

See `CLAUDE.md` for how questions are added.
