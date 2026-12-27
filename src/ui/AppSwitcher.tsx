import { useEffect, useRef, useState } from 'react'
import { APPS, ECOSYSTEM_NAME, STUDIA_HOME } from '../ecosystem'

/** The other Studia apps, one tap away. Links to other sites open in a new tab. */
export function AppSwitcher() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !ref.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', close)
    }
  }, [open])
  return (
    <div className="menu-wrap" ref={ref}>
      <button className="icon-btn" aria-label={`${ECOSYSTEM_NAME} apps`} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span aria-hidden>▦</span>
      </button>
      {open && (
        <div className="menu" role="menu">
          <p className="menu-title">{ECOSYSTEM_NAME} apps</p>
          {APPS.filter((a) => a.id !== 'testover').map((a) => (
            <a key={a.id} className="app-link" href={`${a.url}/`} target="_blank" rel="noreferrer" role="menuitem">
              <span className="swatch" style={{ background: a.color }} aria-hidden />
              <span>
                <strong>{a.name}</strong>
                <span className="muted small block">{a.tagline}</span>
              </span>
            </a>
          ))}
          <a className="app-link" href={STUDIA_HOME} target="_blank" rel="noreferrer" role="menuitem">
            <span className="swatch" style={{ background: '#557c72' }} aria-hidden />
            <span>
              <strong>Studia</strong>
              <span className="muted small block">Today's plan across every app</span>
            </span>
          </a>
        </div>
      )}
    </div>
  )
}
