import { useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import { BANK, BANK_TOTAL, loadTopic, type BankQuestion, type BankTopic } from '../data/bank'
import { getProgress, markCard, subscribe, type Progress } from '../progress'
import { Code } from './Code'
import { Markdown } from './markdown'

const BASE = import.meta.env.BASE_URL

function counts(p: Progress, topic: string, total: number) {
  let knew = 0
  let review = 0
  for (const [id, c] of Object.entries(p.cards ?? {})) {
    if (!id.startsWith(`${topic}-`)) continue
    if (c.s === 'knew') knew++
    else review++
  }
  return { knew, review, left: total - knew - review }
}

function Credit() {
  return (
    <p className="muted small">
      Questions and answers from{' '}
      <a href={BANK.source} target="_blank" rel="noreferrer">
        NotHarshhaa/DevOps-Interview-Questions
      </a>{' '}
      ({BANK.licence} licence,{' '}
      <a href={`${BASE}licenses/devops-interview-questions.txt`} target="_blank" rel="noreferrer">
        notice
      </a>
      ), copied at commit {BANK.commit.slice(0, 7)}. They are a study list, not questions from interview reports like the tests, so check anything that surprises you.
    </p>
  )
}

/** Every topic of the practice bank, with how many cards you knew, want to review, and have left. */
export function BankPage({ onTopic }: { onTopic: (id: string) => void }) {
  const progress = useSyncExternalStore(subscribe, getProgress)
  return (
    <>
      <section className="hero">
        <p className="eyebrow">Practice bank</p>
        <h1>DevOps flashcards</h1>
        <p>
          {BANK_TOTAL.toLocaleString('en-IN')} questions with answers, in {BANK.topics.length} topics. Read the question, answer it in your head (or out loud, as in an interview), then
          show the answer and mark it: <b>Knew it</b> or <b>Review again</b>. Cards to review come back after the new ones.
        </p>
      </section>
      <section className="days">
        {BANK.topics.map((t) => {
          const c = counts(progress, t.id, t.count)
          return (
            <article key={t.id} className="day card">
              <h3>{t.name}</h3>
              <div className="meter" aria-label={`${c.knew} of ${t.count} known`}>
                <span style={{ width: `${(c.knew / t.count) * 100}%`, background: 'var(--accent)' }} />
              </div>
              <p className="muted small">
                {t.count} cards · {c.knew} known · {c.review} to review · {c.left} new
              </p>
              <button className="btn primary" onClick={() => onTopic(t.id)}>
                {c.knew + c.review ? 'Carry on' : 'Start'}
              </button>
            </article>
          )
        })}
      </section>
      <Credit />
    </>
  )
}

type Mode = 'next' | 'review'

/** Flashcards for one topic: new cards first, then the ones marked "review again". */
export function Flashcards({ topic }: { topic: BankTopic }) {
  const progress = useSyncExternalStore(subscribe, getProgress)
  const [questions, setQuestions] = useState<BankQuestion[] | null>(null)
  const [mode, setMode] = useState<Mode>('next')
  const [round, setRound] = useState(0)
  const [pos, setPos] = useState(0)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    let live = true
    loadTopic(topic.id).then((q) => live && setQuestions(q))
    return () => {
      live = false
    }
  }, [topic.id])

  // The deck is worked out when a round starts, so marking a card doesn't reshuffle what is left.
  const deck = useMemo(() => {
    if (!questions) return []
    const cards = getProgress().cards ?? {}
    const review = questions.filter((q) => cards[q.id]?.s === 'review').sort((a, b) => cards[a.id].at - cards[b.id].at)
    if (mode === 'review') return review
    return [...questions.filter((q) => !cards[q.id]), ...review]
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questions, mode, round])

  const card = deck[pos]
  const c = counts(progress, topic.id, topic.count)

  const next = (s?: 'knew' | 'review') => {
    if (card && s) markCard(card.id, s)
    setShown(false)
    setPos((p) => p + 1)
  }
  const restart = (m: Mode) => {
    setMode(m)
    setRound((r) => r + 1)
    setPos(0)
    setShown(false)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!card || (e.target as HTMLElement).closest('input, textarea, button')) return
      if (!shown && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault()
        setShown(true)
      } else if (shown && e.key === '1') next('knew')
      else if (shown && e.key === '2') next('review')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <>
      <section className="hero">
        <p className="eyebrow">Practice bank</p>
        <h1>{topic.name}</h1>
        <p className="muted small">
          {c.knew} known · {c.review} to review · {c.left} new
        </p>
        <div className="modes">
          <button className={mode === 'next' ? 'btn primary' : 'btn'} onClick={() => restart('next')}>
            New and review
          </button>
          <button className={mode === 'review' ? 'btn primary' : 'btn'} onClick={() => restart('review')} disabled={!c.review}>
            Review only ({c.review})
          </button>
        </div>
      </section>

      {!questions ? (
        <p className="muted">Loading…</p>
      ) : card ? (
        <section className="card flashcard">
          <p className="eyebrow">
            Card {pos + 1} of {deck.length}
            {progress.cards?.[card.id]?.s === 'review' ? ' · marked to review' : ''}
          </p>
          <h2 className="q">
            <Code text={card.q} />
          </h2>
          {shown ? (
            <>
              <Markdown text={card.a} />
              <div className="actions">
                <button className="btn primary" onClick={() => next('knew')}>
                  Knew it
                </button>
                <button className="btn" onClick={() => next('review')}>
                  Review again
                </button>
              </div>
              <p className="muted small keys">Keys: 1 knew it, 2 review again</p>
            </>
          ) : (
            <div className="actions">
              <button className="btn primary" onClick={() => setShown(true)}>
                Show answer
              </button>
              <button className="btn" onClick={() => next()}>
                Skip
              </button>
            </div>
          )}
        </section>
      ) : (
        <section className="card">
          <h2>{deck.length ? 'Round done' : mode === 'review' ? 'Nothing to review' : 'All done'}</h2>
          <p>
            {c.review
              ? `${c.review} cards are waiting for review. Go again while they are fresh.`
              : c.left
                ? `${c.left} new cards left.`
                : `You marked every card in this topic as known.`}
          </p>
          <div className="actions">
            {c.review > 0 && (
              <button className="btn primary" onClick={() => restart('review')}>
                Review {c.review}
              </button>
            )}
            <button className="btn" onClick={() => restart('next')}>
              Start again
            </button>
          </div>
        </section>
      )}
      <Credit />
    </>
  )
}
