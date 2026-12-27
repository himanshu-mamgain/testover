import { useEffect, useState } from 'react'
import { AccountButton } from '../account/AccountButton'
import { dayByNumber } from '../data'
import { AppSwitcher } from './AppSwitcher'
import { Home } from './Home'
import { Quiz } from './Quiz'

const BASE = import.meta.env.BASE_URL // "/testover/" on GitHub Pages, "/" locally

function dayFromUrl(): number | null {
  const n = Number(new URLSearchParams(window.location.search).get('day'))
  return Number.isInteger(n) && dayByNumber(n) ? n : null
}

export function App() {
  const [day, setDay] = useState<number | null>(dayFromUrl)

  useEffect(() => {
    const onPop = () => setDay(dayFromUrl())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    const d = day ? dayByNumber(day) : null
    document.title = d ? `Day ${d.day}: ${d.title} · testover` : 'testover · daily DevOps tests'
  }, [day])

  const go = (n: number | null) => {
    window.history.pushState(null, '', n ? `${BASE}?day=${n}` : BASE)
    setDay(n)
    window.scrollTo({ top: 0 })
  }

  const current = day ? dayByNumber(day) : undefined
  return (
    <>
      <header className="bar">
        <a
          className="brand"
          href={BASE}
          onClick={(e) => {
            e.preventDefault()
            go(null)
          }}
        >
          <span className="logo" aria-hidden>
            ✓
          </span>
          testover
        </a>
        <div className="bar-actions">
          <AppSwitcher />
          <AccountButton />
        </div>
      </header>
      <main>{current ? <Quiz key={current.day} day={current} onHome={() => go(null)} /> : <Home onStart={go} />}</main>
      <footer className="muted small">
        Part of <a href="https://himanshu-mamgain.github.io/studia/" target="_blank" rel="noreferrer">Studia</a> · Questions are based on candidates' interview reports, linked on each question ·{' '}
        <a href="https://github.com/himanshu-mamgain/testover" target="_blank" rel="noreferrer">
          GitHub
        </a>
      </footer>
    </>
  )
}
