import { useMemo, useRef, useState } from 'react'
import { checkTyped } from '../check'
import { REPORTS } from '../data/reports'
import type { Track } from '../data/tracks'
import { LEVELS, type Day, type Question } from '../data/types'
import { addAttempt, newId, type Attempt } from '../progress'
import { TopicChart } from './Chart'
import { Code } from './Code'

/** Options in a random order for each attempt, so the right answer isn't always in the same place. */
function shuffled(n: number): number[] {
  const order = Array.from({ length: n }, (_, i) => i)
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}

function Basis({ q }: { q: Question }) {
  return (
    <div className="basis">
      {q.basis.map((b, i) => {
        const r = REPORTS[b.report]
        return (
          <p key={i} className="small">
            <span className={b.kind === 'asked' ? 'chip asked' : 'chip builds'}>{b.kind === 'asked' ? 'Asked at' : 'Builds up to'}</span>{' '}
            <a href={r.url} target="_blank" rel="noreferrer">
              {r.company}
              {r.role ? `, ${r.role}` : ''} ({r.source}
              {r.date ? `, ${r.date}` : ''})
            </a>
            {b.note && <span className="muted"> · {b.note}</span>}
          </p>
        )
      })}
    </div>
  )
}

type Answer = { given: string; right: boolean }

/** Easy questions first, then medium, then hard; the file's order is kept within a level. */
const byLevel = (qs: Question[]) => LEVELS.flatMap((l) => qs.filter((q) => q.level === l))

export function Quiz({ track, day, onHome }: { track: Track; day: Day; onHome: () => void }) {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, Answer>>({})
  const [typed, setTyped] = useState('')
  const [done, setDone] = useState<Attempt | null>(null)
  const [round, setRound] = useState(0)
  const questions = useMemo(() => byLevel(day.questions), [day])
  const orders = useMemo(() => Object.fromEntries(questions.map((q) => [q.id, q.kind === 'mcq' ? shuffled(q.options.length) : []])), [day, round])
  const inputRef = useRef<HTMLInputElement>(null)

  const q = questions[index]
  const answered = q ? answers[q.id] : undefined

  function answer(given: string, right: boolean) {
    setAnswers((a) => ({ ...a, [q.id]: { given, right } }))
  }

  function next() {
    setTyped('')
    if (index + 1 < questions.length) {
      setIndex(index + 1)
      setTimeout(() => inputRef.current?.focus(), 0)
      return
    }
    const byTopic: Record<string, [number, number]> = {}
    for (const x of questions) {
      const t = (byTopic[x.topic] ??= [0, 0])
      t[1] += 1
      if (answers[x.id]?.right) t[0] += 1
    }
    const attempt: Attempt = {
      id: newId(),
      track: track.id,
      day: day.day,
      at: Date.now(),
      score: questions.filter((x) => answers[x.id]?.right).length,
      total: questions.length,
      wrong: questions.filter((x) => !answers[x.id]?.right).map((x) => x.id),
      byTopic,
    }
    addAttempt(attempt)
    setDone(attempt)
    window.scrollTo({ top: 0 })
  }

  function restart() {
    setIndex(0)
    setAnswers({})
    setTyped('')
    setDone(null)
    setRound((r) => r + 1)
  }

  if (done) {
    const pct = Math.round((done.score / done.total) * 100)
    const wrong = questions.filter((x) => done.wrong.includes(x.id))
    return (
      <section className="card">
        <p className="eyebrow">
          {track.name} · {track.unit} {day.day} · results
        </p>
        <h1>
          {done.score}/{done.total} <span className="muted">({pct}%)</span>
        </h1>
        <p>{pct === 100 ? 'Perfect. Take it again tomorrow to make it stick.' : pct >= 80 ? 'Strong. Review the few you missed below.' : pct >= 50 ? 'Good start. Read the explanations below, then try again.' : 'Read the explanations below and run each command in your terminal, then try again.'}</p>
        <p className="levels small">
          {LEVELS.map((l) => {
            const qs = questions.filter((x) => x.level === l)
            if (!qs.length) return null
            const right = qs.filter((x) => !done.wrong.includes(x.id)).length
            return (
              <span key={l} className={`level ${l}`}>
                {l} {right}/{qs.length}
              </span>
            )
          })}
        </p>
        <h2>By topic</h2>
        <TopicChart byTopic={done.byTopic} />
        {wrong.length > 0 && (
          <>
            <h2>Review what you missed</h2>
            {wrong.map((x) => (
              <div key={x.id} className="review">
                <p className="q">{x.prompt}</p>
                <p className="small">
                  Your answer: <span className="error">{answers[x.id]?.given || '(none)'}</span>
                </p>
                <p className="small">
                  Right answer: <strong>{x.kind === 'mcq' ? x.options[x.answer] : <Code text={x.answer} />}</strong>
                </p>
                <p className="small">
                  <Code text={x.explain} />
                </p>
              </div>
            ))}
          </>
        )}
        <div className="row">
          <button className="btn primary" onClick={restart}>
            Take it again
          </button>
          <button className="btn" onClick={onHome}>
            Back to {track.name}
          </button>
        </div>
      </section>
    )
  }

  const order = orders[q.id]
  return (
    <section className="card">
      <div className="quiz-top">
        <p className="eyebrow">
          {track.unit} {day.day} · {day.title}
        </p>
        <p className="muted small">
          {index + 1} of {questions.length}
        </p>
      </div>
      <div className="progress" aria-hidden>
        <span style={{ width: `${(index / questions.length) * 100}%` }} />
      </div>
      <p className="topic-tag">
        {q.topic} <span className={`level ${q.level}`}>{q.level}</span>
      </p>
      <h2 className="q">
        <Code text={q.prompt} />
      </h2>

      {q.kind === 'mcq' ? (
        <div className="options">
          {order.map((i) => {
            const chosen = answered?.given === q.options[i]
            const state = !answered ? '' : i === q.answer ? 'right' : chosen ? 'wrong' : 'dim'
            return (
              <button key={i} className={`option ${state}`} disabled={Boolean(answered)} onClick={() => answer(q.options[i], i === q.answer)}>
                <Code text={q.options[i]} />
              </button>
            )
          })}
        </div>
      ) : (
        <form
          className="typed"
          onSubmit={(e) => {
            e.preventDefault()
            if (!answered && typed.trim()) answer(typed, checkTyped(q, typed))
          }}
        >
          <span className="prompt-sign" aria-hidden>
            $
          </span>
          <input
            ref={inputRef}
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            placeholder={q.placeholder ?? 'type your answer'}
            disabled={Boolean(answered)}
            autoFocus
            autoCapitalize="off"
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
            aria-label="Your answer"
          />
          {!answered && (
            <button className="btn primary" type="submit" disabled={!typed.trim()}>
              Check
            </button>
          )}
        </form>
      )}

      {answered ? (
        <div className={`feedback ${answered.right ? 'right' : 'wrong'}`}>
          <p className="verdict">{answered.right ? '✓ Right' : '✗ Not quite'}</p>
          {q.kind === 'typed' && (
            <p>
              Answer: <Code text={`\`${q.answer}\``} />
            </p>
          )}
          <p>
            <Code text={q.explain} />
          </p>
          {q.sayThis && (
            <p className="say">
              <strong>Say this in the interview:</strong> <Code text={q.sayThis} />
            </p>
          )}
          <Basis q={q} />
          <button className="btn primary" onClick={next} autoFocus>
            {index + 1 < questions.length ? 'Next question' : 'See results'}
          </button>
        </div>
      ) : (
        q.kind === 'typed' && (
          <button className="link-btn small" onClick={() => answer('(skipped)', false)}>
            I don't know: show the answer
          </button>
        )
      )}
    </section>
  )
}
