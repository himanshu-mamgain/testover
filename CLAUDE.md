# testover

Tests for everything the owner is learning, part of **Studia** (with Structura, Schemata and DSA Atlas). Two halves:

- **The website** (`src/`, Vite + React + TypeScript): tests in **tracks** (`src/data/tracks.ts`): Linux and
  DevOps (the career goal, a 32-day plan: days 1–14 Linux, 15–32 Git, Docker, CI/CD, Jenkins, AWS, Terraform,
  Kubernetes, monitoring, Ansible, releases), System design (Structura), Databases (Schemata) and DSA (DSA Atlas).
  Multiple choice and typed answers, with charts of your scores per track and overall. Routes:
  `?track=<id>` and `?track=<id>&test=<n>` (old `?day=<n>` links open the Linux track). Published to GitHub Pages at
  https://himanshu-mamgain.github.io/testover/ by `.github/workflows/pages.yml` (`BASE_PATH=/testover/`).
- **The practice bank** (`src/data/bank/`, `src/ui/Bank.tsx`, routes `?bank` and `?bank=<topic>`): 2,150 DevOps
  interview questions with answers as flashcards (Knew it / Review again, kept in the progress row as `cards`, newest
  mark wins on merge). Copied from [NotHarshhaa/DevOps-Interview-Questions](https://github.com/NotHarshhaa/DevOps-Interview-Questions)
  (MIT per its README; notice in `public/licenses/`) by `scripts/bank.mjs` from a pinned commit: refresh by re-running it.
  It is a study list, **not** interview reports, so the real-report rule applies to tests, not to the bank; never mix
  bank questions into the tests. Keep its credit visible on the bank pages.
- **An installable app** (PWA): `vite-plugin-pwa` in `vite.config.ts` makes the manifest and a service worker
  that precaches the whole site, so every test opens offline; icons are made from `public/favicon.svg` by
  `pwa-assets.config.ts`. `src/pwa/InstallButton.tsx` shows Install in the top bar (the browser's dialog on
  Android and desktop; Share → Add to Home Screen steps on iPad and iPhone). Progress made offline syncs later.
- **The terminal labs** (`testover.sh`, `tests/dayNN.sh`): hands-on tasks graded in a sandbox folder.

## Hard rules

- **Every question is based on a real interview report.** Reports live in `src/data/reports.ts`, each
  with a link to what a candidate wrote (Glassdoor, LeetCode Discuss, PracHub, a candidate's write-up).
  A question's `basis` says `asked` (the report asked it, or a close variant) or `builds-to` (you need it
  to answer a reported question; `note` says how). Never add a company without a link, never from
  memory or a "commonly asked" list. If the search finds nothing for a topic, don't invent a basis: say so.
- **Levels**: every question has `level` (`easy`, `medium`, `hard`). A test is shown easy → hard, and must have
  at least 20% hard and at most 45% easy (`npm test` checks). Hard means a scenario or a "why", not trivia.
- **Typed answers**: `accept` patterns are matched against the answer after `normalise()` in
  `src/check.ts` (spaces squeezed, `"` becomes `'`, leading `sudo `/`$ ` and a trailing `;` dropped).
  Give `examples.right` and `examples.wrong`; `npm test` checks them all.
- **No backend.** The only server is the Studia account (Supabase): GitHub sign-in on the Studia site and
  this app's own `app_progress` row (`app = 'testover'`), guarded by row-level security. Keep sign-in a
  switch (`VITE_REQUIRE_SIGN_IN`): with it off, every page works signed out. Keep `localStorage` keys
  prefixed `testover:`.
- **Work on a branch, open a pull request, wait for Check (`ci.yml`), merge it with a merge commit.**
  Never push to `main`.
- Simple English for everything a learner reads. Check anything visual at 390px wide.

## Adding a test

A new track: add it to `TRACKS` with its own `tests` and `plan`. Questions for the Structura, Schemata and
DSA tracks follow the same rule: a real report for each basis (Structura's `askedAt.json` links are a good start).
Attempts store `track` (missing means `linux`).

A day of the Linux and DevOps track:

1. `src/data/dayNN.ts`: 10 to 20 questions, a mix of `mcq` (4 options; they are shuffled when shown)
   and `typed`. Each has a `topic`, a `level`, an `explain`, often a `sayThis`, and a `basis`.
2. Register it in `DAYS` in `src/data/index.ts`, with the same title as `PLAN` and the README.
3. Optionally a terminal lab, `tests/dayNN.sh` (see day01.sh).
4. `npm test`, `npm run build`, then a PR.

## Commands

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # question bank and merge tests
npm run build      # typecheck + production build
```
