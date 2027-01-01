import { useSyncExternalStore } from 'react'
import { BANK, BANK_TOTAL } from '../data/bank'
import { TRACKS, trackById } from '../data/tracks'
import { attemptsOf, bestByTest, getProgress, pctOf, subscribe, trackOf } from '../progress'
import { AttemptsChart } from './Chart'

/** All tracks: what you are testing yourself on, and how it is going. */
export function Home({ onTrack, onBank }: { onTrack: (id: string) => void; onBank: () => void }) {
  const progress = useSyncExternalStore(subscribe, getProgress)
  const taken = progress.attempts.length
  const avg = taken ? Math.round(progress.attempts.reduce((s, a) => s + pctOf(a), 0) / taken) : 0
  const known = Object.values(progress.cards ?? {}).filter((c) => c.s === 'knew').length
  const questions = TRACKS.reduce((s, t) => s + t.tests.reduce((n, d) => n + d.questions.length, 0), 0)
  return (
    <>
      <section className="hero">
        <h1>Test what you learn, every day</h1>
        <p>
          One place for every subject you are studying: the Linux and DevOps plan, system design from Structura, databases from Schemata and DSA from DSA Atlas.
          Questions come from real interview reports, linked on each one. Pick an option or type the answer, then read why, and what to say in the interview.
        </p>
      </section>

      <section className="card">
        <div className="stats">
          <div>
            <strong>{taken}</strong>
            <span className="muted small">tests taken</span>
          </div>
          <div>
            <strong>{questions}</strong>
            <span className="muted small">questions ready</span>
          </div>
          <div>
            <strong>{taken ? `${avg}%` : '–'}</strong>
            <span className="muted small">average score</span>
          </div>
        </div>
        {taken > 1 && (
          <>
            <h2>Your scores over time</h2>
            <AttemptsChart attempts={progress.attempts} seriesOf={(a) => trackById(trackOf(a))?.name ?? trackOf(a)} colorOf={(name) => TRACKS.find((t) => t.name === name)?.color} />
          </>
        )}
      </section>

      <h2 className="section-title">Tracks</h2>
      <section className="days">
        {TRACKS.map((t) => {
          const best = bestByTest(progress, t.id)
          const tried = attemptsOf(progress, t.id).length
          const ready = t.tests.length
          const done = [...best.keys()].filter((n) => t.tests.some((d) => d.day === n)).length
          return (
            <article key={t.id} className={ready ? 'day card track' : 'day card track planned'} style={{ borderTopColor: t.color }}>
              <p className="eyebrow" style={{ color: t.color }}>
                {t.source.url ? (
                  <a href={t.source.url} target="_blank" rel="noreferrer" style={{ color: t.color }}>
                    {t.source.label}
                  </a>
                ) : (
                  t.source.label
                )}
              </p>
              <h3>{t.name}</h3>
              <p className="small">{t.blurb}</p>
              {ready ? (
                <>
                  <div className="meter" aria-label={`${done} of ${ready} tests done`}>
                    <span style={{ width: `${(done / ready) * 100}%`, background: t.color }} />
                  </div>
                  <p className="muted small">
                    {done} of {ready} {t.unit.toLowerCase()}s done · {tried} attempts
                  </p>
                  <button className="btn primary" onClick={() => onTrack(t.id)}>
                    Open
                  </button>
                </>
              ) : (
                <p className="muted small">Tests coming next, from the topics you study there.</p>
              )}
            </article>
          )
        })}
      </section>

      <h2 className="section-title">Practice bank</h2>
      <section className="card bank-card">
        <h3>DevOps flashcards</h3>
        <p className="small">
          {BANK_TOTAL.toLocaleString('en-IN')} interview questions with answers in {BANK.topics.length} topics (Linux, Git, containers and Kubernetes, CI/CD, cloud, IaC, monitoring,
          networking and security, scripting). A study list to drill between tests.
        </p>
        <div className="meter" aria-label={`${known} of ${BANK_TOTAL} known`}>
          <span style={{ width: `${(known / BANK_TOTAL) * 100}%`, background: 'var(--accent)' }} />
        </div>
        <p className="muted small">{known} known so far</p>
        <button className="btn primary" onClick={onBank}>
          Open flashcards
        </button>
      </section>
    </>
  )
}
