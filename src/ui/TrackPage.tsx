import { useSyncExternalStore } from 'react'
import type { Track } from '../data/tracks'
import { attemptsOf, bestByTest, getProgress, subscribe } from '../progress'
import { AttemptsChart, BestByTestChart } from './Chart'

/** One track: its charts, its tests, and what is planned next. */
export function TrackPage({ track, onStart }: { track: Track; onStart: (n: number) => void }) {
  const progress = useSyncExternalStore(subscribe, getProgress)
  const best = bestByTest(progress, track.id)
  const ready = new Set(track.tests.map((d) => d.day))
  const attempts = attemptsOf(progress, track.id)
  const next = track.plan.filter((p) => !ready.has(p.day))
  const unit = track.unit
  return (
    <>
      <section className="hero">
        <p className="eyebrow" style={{ color: track.color }}>
          {track.source.label}
        </p>
        <h1>{track.name}</h1>
        <p>{track.blurb}</p>
      </section>

      {track.plan.length > 0 && (
        <section className="card">
          <h2>Best score per {unit.toLowerCase()}</h2>
          <BestByTestChart plan={track.plan} best={best} ready={ready} unit={unit} />
          {attempts.length > 1 && (
            <>
              <h2>Every attempt</h2>
              <AttemptsChart attempts={attempts} seriesOf={(a) => `${unit} ${a.day}`} />
            </>
          )}
        </section>
      )}

      <section className="days">
        {track.tests.map((d) => {
          const b = best.get(d.day)
          return (
            <article key={d.day} className="day card">
              <p className="eyebrow">
                {unit} {d.day}
              </p>
              <h3>{d.title}</h3>
              <p className="small">{d.summary}</p>
              <p className="muted small">
                {d.questions.length} questions · {d.questions.filter((q) => q.level === 'hard').length} hard · {d.questions.filter((q) => q.kind === 'typed').length} typed{b !== undefined ? ` · best ${b}%` : ''}
              </p>
              <button className="btn primary" onClick={() => onStart(d.day)}>
                {b === undefined ? 'Take the test' : 'Take it again'}
              </button>
              {track.id === 'linux' && d.day <= 2 && (
                <p className="muted small lab">
                  Hands-on lab: <code>./testover.sh start {d.day}</code>
                </p>
              )}
            </article>
          )
        })}
      </section>

      {track.tests.length === 0 && (
        <section className="card">
          <p>No tests yet. They will come from the topics you study{track.source.url ? ' in ' : ''}
            {track.source.url && (
              <a href={track.source.url} target="_blank" rel="noreferrer">
                {track.source.label.replace('From ', '')}
              </a>
            )}
            .
          </p>
        </section>
      )}

      {next.length > 0 && (
        <section className="card">
          <h2>Coming next</h2>
          <ul className="next-days">
            {next.map((p) => (
              <li key={p.day}>
                {unit} {p.day}: {p.title}
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
