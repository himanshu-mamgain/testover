// Builds the practice bank (src/data/bank/*.json) from a local clone of
// https://github.com/NotHarshhaa/DevOps-Interview-Questions (MIT, per its README).
// Run by hand when you want a newer copy:
//   git clone --depth 1 https://github.com/NotHarshhaa/DevOps-Interview-Questions /tmp/dq
//   node scripts/bank.mjs /tmp/dq
// The JSON is committed, so the build never needs the network.
import { execSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const repo = process.argv[2]
if (!repo || !existsSync(join(repo, 'README.md'))) {
  console.error('usage: node scripts/bank.mjs <path to a clone of DevOps-Interview-Questions>')
  process.exit(1)
}
const commit = execSync('git rev-parse HEAD', { cwd: repo }).toString().trim()

// The files write a few symbols in LaTeX ($\rightarrow$, $< 30\text{MB}$). Plain text reads better.
function unlatex(md) {
  return md
    .split(/(```[\s\S]*?```|`[^`\n]*`)/)
    .map((part, i) =>
      i % 2
        ? part
        : part.replace(/\$([^$`\n]{1,80}?)\$/g, (whole, tex) => {
            if (!tex.includes('\\') && !/^[<>≤≥]/.test(tex)) return whole
            return tex
              .replace(/\\text\{([^}]*)\}/g, '$1')
              .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)')
              .replace(/\^\{([^}]*)\}/g, '^$1')
              .replace(/\\rightarrow/g, '→')
              .replace(/\\times/g, '×')
              .replace(/\\approx/g, '≈')
              .replace(/\\le\b/g, '≤')
              .replace(/\\ge\b/g, '≥')
              .replace(/\\epsilon/g, 'ε')
              .replace(/\\lfloor/g, '⌊')
              .replace(/\\rfloor/g, '⌋')
              .replace(/\\%/g, '%')
              .replace(/\\,/g, ' ')
          }),
    )
    .join('')
}

const clean = (s) => s.replace(/\*\*/g, '').replace(/^\d+\.\s*/, '').trim()

const out = join(import.meta.dirname, '..', 'src', 'data', 'bank')
rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })

const topics = []
for (const dir of readdirSync(repo).sort()) {
  const file = join(repo, dir, 'README.md')
  if (!existsSync(file)) continue
  const md = readFileSync(file, 'utf8')
  const title = clean((md.match(/^# (.+)$/m)?.[1] ?? dir).replace(/\s*-\s*DevOps Interview Questions.*$/i, '').replace(/\s*\(\d+ Questions\)/i, ''))
  const questions = []
  // Each question is "### **N. Question?**" then "**Answer:**" and the answer, up to the next heading or rule.
  const blocks = md.split(/^### /m).slice(1)
  for (const block of blocks) {
    const [head, ...rest] = block.split('\n')
    const n = head.match(/^\*\*(\d+)\./)?.[1]
    if (!n) continue
    let body = rest.join('\n').split(/^## |^---\s*$/m)[0].trim()
    body = body.replace(/^\*\*Answer:\*\*\s*/, '').trim()
    if (!body) continue
    questions.push({ id: `${dir}-${n}`, q: unlatex(clean(head)), a: unlatex(body) })
  }
  if (!questions.length) continue
  writeFileSync(join(out, `${dir}.json`), JSON.stringify(questions))
  topics.push({ id: dir, name: title, count: questions.length, url: `https://github.com/NotHarshhaa/DevOps-Interview-Questions/tree/${commit}/${dir}` })
}
writeFileSync(
  join(out, 'index.json'),
  JSON.stringify({ source: 'https://github.com/NotHarshhaa/DevOps-Interview-Questions', commit, licence: 'MIT', topics }, null, 2) + '\n',
)
console.log(`${topics.reduce((s, t) => s + t.count, 0)} questions in ${topics.length} topics from ${commit.slice(0, 7)}`)
