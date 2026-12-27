import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { startAccount } from './account/account'
import { App } from './ui/App'
import './styles.css'

// With sign-in required and no session, startAccount sends the visitor to Studia's login
// and the app doesn't start only to leave.
if (!startAccount()) {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
