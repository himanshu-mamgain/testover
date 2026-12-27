import { useEffect, useRef, useState } from 'react'
import { signIn, signOut, syncNow, useAccount } from './account'

const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })
function ago(t: number): string {
  const s = Math.round((t - Date.now()) / 1000)
  if (s > -45) return 'just now'
  if (s > -3600) return rtf.format(Math.round(s / 60), 'minute')
  if (s > -86400) return rtf.format(Math.round(s / 3600), 'hour')
  return rtf.format(Math.round(s / 86400), 'day')
}

/** Your Studia account in the top bar: sign in with GitHub, see that results are synced, sign out. */
export function AccountButton() {
  const account = useAccount()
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

  if (account.status === 'off') return null
  const user = account.status === 'signed-in' ? account.user : undefined

  return (
    <div className="menu-wrap" ref={ref}>
      <button className="icon-btn" aria-label={user ? `Your Studia account: ${user.name}` : 'Sign in to Studia'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {user?.avatar ? <img className="avatar" src={user.avatar} alt="" width={30} height={30} referrerPolicy="no-referrer" /> : <span aria-hidden>👤</span>}
        {account.error && <span className="dot" aria-hidden />}
      </button>
      {open && (
        <div className="menu" role="dialog" aria-label="Studia account">
          {user ? (
            <>
              <p className="menu-title">{user.name}</p>
              {user.login && <p className="muted small">@{user.login} on GitHub</p>}
              <p className="small">
                {account.syncing ? 'Syncing your results…' : account.error ? <span className="error">{account.error}</span> : `✓ Synced${account.syncedAt ? ` ${ago(account.syncedAt)}` : ''}`}
              </p>
              <p className="muted small">Your test results are saved to your Studia account and follow you to every device.</p>
              <div className="row">
                <button className="btn" onClick={() => void syncNow()} disabled={account.syncing}>Sync now</button>
                <button className="btn" onClick={() => void signOut().then(() => setOpen(false))}>Sign out</button>
              </div>
            </>
          ) : (
            <>
              <p className="menu-title">Sign in to Studia</p>
              <p className="small">One free account for testover, Structura, Schemata and DSA Atlas. Your results follow you to every device.</p>
              {account.error && <p className="error small">{account.error}</p>}
              <button className="btn primary" onClick={() => void signIn()} disabled={account.status === 'loading'}>
                {account.status === 'loading' ? 'Opening GitHub…' : 'Continue with GitHub'}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  )
}
