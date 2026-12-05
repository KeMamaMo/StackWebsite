import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import PaydayLanding from './components/payday/PaydayLanding'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PaydayLanding />
  </StrictMode>,
)
