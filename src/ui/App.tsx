import { useEffect, useState } from 'react'
import { AccountButton } from '../account/AccountButton'
import { testOf, trackById } from '../data/tracks'
import { InstallButton } from '../pwa/InstallButton'
import { AppSwitcher } from './AppSwitcher'
import { Home } from './Home'
import { Quiz } from './Quiz'
import { TrackPage } from './TrackPage'

const BASE = import.meta.env.BASE_URL // "/testover/" on GitHub Pages, "/" locally

interface Route {
  track: string | null
  test: number | null
}

/** ?track=linux&test=3. Older links, ?day=3, still open the Linux track's day 3. */
function routeFromUrl(): Route {
  const q = new URLSearchParams(window.location.search)
  const day = Number(q.get('day'))
  if (!q.get('track') && Number.isInteger(day) && day > 0) return { track: 'linux', test: day }
  const track = trackById(q.get('track')) ? q.get('track') : null
  const n = Number(q.get('test'))
  return { track, test: track && Number.isInteger(n) && n > 0 ? n : null }
}

const urlOf = (r: Route) => (r.track ? `${BASE}?track=${r.track}${r.test ? `&test=${r.test}` : ''}` : BASE)

export function App() {
  const [route, setRoute] = useState<Route>(routeFromUrl)

  useEffect(() => {
    const onPop = () => setRoute(routeFromUrl())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const track = trackById(route.track)
  const test = track && route.test ? testOf(track, route.test) : undefined

  useEffect(() => {
    document.title = test && track ? `${track.unit} ${test.day}: ${test.title} · testover` : track ? `${track.name} · testover` : 'testover · test what you learn'
  }, [track, test])

  const go = (r: Route) => {
    window.history.pushState(null, '', urlOf(r))
    setRoute(r)
    window.scrollTo({ top: 0 })
  }

  return (
    <>
      <header className="bar">
        <a
          className="brand"
          href={BASE}
          onClick={(e) => {
            e.preventDefault()
            go({ track: null, test: null })
          }}
        >
          <span className="logo" aria-hidden>
            ✓
          </span>
          testover
        </a>
        <div className="bar-actions">
          <InstallButton />
          <AppSwitcher />
          <AccountButton />
        </div>
      </header>
      <main>
        {track && (
          <nav className="crumbs small">
            <a href={BASE} onClick={(e) => (e.preventDefault(), go({ track: null, test: null }))}>
              All tracks
            </a>
            {test && (
              <>
                {' › '}
                <a href={urlOf({ track: track.id, test: null })} onClick={(e) => (e.preventDefault(), go({ track: track.id, test: null }))}>
                  {track.name}
                </a>
              </>
            )}
          </nav>
        )}
        {track && test ? (
          <Quiz key={`${track.id}-${test.day}`} track={track} day={test} onHome={() => go({ track: track.id, test: null })} />
        ) : track ? (
          <TrackPage track={track} onStart={(n) => go({ track: track.id, test: n })} />
        ) : (
          <Home onTrack={(id) => go({ track: id, test: null })} />
        )}
      </main>
      <footer className="muted small">
        Part of <a href="https://himanshu-mamgain.github.io/studia/" target="_blank" rel="noreferrer">Studia</a> · Questions are based on candidates' interview reports, linked on each question ·{' '}
        <a href="https://github.com/himanshu-mamgain/testover" target="_blank" rel="noreferrer">
          GitHub
        </a>
      </footer>
    </>
  )
}
