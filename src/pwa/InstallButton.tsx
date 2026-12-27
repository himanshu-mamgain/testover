import { useEffect, useState, useSyncExternalStore } from 'react'
import { getInstallKind, promptInstall, subscribeInstall } from './install'

/**
 * "Install" in the top bar while the app can be installed. Chrome, Edge and Samsung Internet
 * (Android tablets and phones, desktops) open their own dialog; on iPad and iPhone there is
 * none, so it explains Share → Add to Home Screen. Hidden once installed.
 */
export function InstallButton() {
  const kind = useSyncExternalStore(subscribeInstall, getInstallKind, () => 'unavailable' as const)
  const [help, setHelp] = useState(false)

  useEffect(() => {
    if (!help) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setHelp(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [help])

  if (kind === 'installed' || kind === 'unavailable') return null

  return (
    <div className="install">
      <button
        type="button"
        className="btn primary install-btn"
        onClick={() => (kind === 'ios' ? setHelp(!help) : void promptInstall())}
        aria-expanded={kind === 'ios' ? help : undefined}
        title="Install the app: opens full screen, works offline"
      >
        ⤓ Install
      </button>
      {help && (
        <>
          <div className="install-scrim" onClick={() => setHelp(false)} />
          <div className="card install-popover" role="dialog" aria-label="Install on iPad or iPhone">
            <button type="button" className="install-close" onClick={() => setHelp(false)} aria-label="Close">
              ✕
            </button>
            <strong>Install testover</strong>
            <ol>
              <li>
                In Safari, tap <b>Share</b> (the square with an arrow up).
              </li>
              <li>
                Choose <b>Add to Home Screen</b>, then <b>Add</b>.
              </li>
              <li>Open testover from your Home Screen. It works offline too.</li>
            </ol>
          </div>
        </>
      )}
    </div>
  )
}
