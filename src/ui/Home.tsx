import { useSyncExternalStore } from 'react'
import { DAYS, PLAN } from '../data'
import { bestByDay, getProgress, subscribe } from '../progress'
import { AttemptsChart, BestByDayChart } from './Chart'

export function Home({ onStart }: { onStart: (day: number) => void }) {
  const progress = useSyncExternalStore(subscribe, getProgress)
  const best = bestByDay(progress)
  const ready = new Set(DAYS.map((d) => d.day))
  const taken = progress.attempts.length
  const avg = taken ? Math.round(progress.attempts.reduce((s, a) => s + (a.total ? a.score / a.total : 0), 0) / taken * 100) : 0
  return (
    <>
      <section className="hero">
        <h1>Linux fundamentals, one test a day</h1>
        <p>
          Every question comes from a real interview report: Amazon, IBM, Wipro, JustDial, Allstate. Answer by picking an option or by typing the command, then read why, and the line to say in the interview.
        </p>
      </section>

      <section className="card">
        <div className="stats">
          <div>
            <strong>{taken}</strong>
            <span className="muted small">tests taken</span>
          </div>
          <div>
            <strong>{best.size}</strong>
            <span className="muted small">of {PLAN.length} days done</span>
          </div>
          <div>
            <strong>{taken ? `${avg}%` : '–'}</strong>
            <span className="muted small">average score</span>
          </div>
        </div>
        <h2>Best score per day</h2>
        <BestByDayChart plan={PLAN} best={best} ready={ready} />
        {taken > 1 && (
          <>
            <h2>Every attempt</h2>
            <AttemptsChart attempts={progress.attempts} />
          </>
        )}
      </section>

      <section className="days">
        {DAYS.map((day) => {
          const b = best.get(day.day)
          return (
            <article key={day.day} className="day card">
              <p className="eyebrow">Day {day.day}</p>
              <h3>{day.title}</h3>
              <p className="small">{day.summary}</p>
              <p className="muted small">
                {day.questions.length} questions · {day.questions.filter((q) => q.kind === 'typed').length} typed{b !== undefined ? ` · best ${b}%` : ''}
              </p>
              <button className="btn primary" onClick={() => onStart(day.day)}>
                {b === undefined ? 'Take the test' : 'Take it again'}
              </button>
              <p className="muted small lab">
                Hands-on lab: <code>./testover.sh start {day.day}</code>
              </p>
            </article>
          )
        })}
      </section>
      <section className="card">
        <h2>Coming next</h2>
        <ul className="next-days">
          {PLAN.filter((p) => !ready.has(p.day)).map((p) => (
            <li key={p.day}>
              Day {p.day}: {p.title}
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
