import { useState } from 'react'
import { RoomOccupancyWidget } from './components/RoomOccupancyWidget'
import { WorkstationsWidget } from './components/WorkstationsWidget'
import { RevenueWidget } from './components/RevenueWidget'
import { AgendaWidget } from './components/AgendaWidget'
import { ActiveClientsWidget } from './components/ActiveClientsWidget'
import { OccupancyRateWidget } from './components/OccupancyRateWidget'
import { ReviewsWidget } from './components/ReviewsWidget'
import { IdleHoursWidget } from './components/IdleHoursWidget'
import { BookingFlow } from './components/booking/BookingFlow'
import { LandingPage } from './components/landing/LandingPage'
import { LoginGate } from './components/auth/LoginGate'

type View = 'home' | 'dashboard' | 'booking'

const titles: Record<View, string> = {
  home: '',
  dashboard: ' — Painel geral',
  booking: ' — Agendamento',
}

const AUTH_KEY = 'focus-hub-authenticated'

function App() {
  const [view, setView] = useState<View>('home')
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem(AUTH_KEY) === 'true',
  )

  if (view === 'home') {
    return <LandingPage view={view} onNavigate={setView} />
  }

  if (view === 'dashboard' && !isAuthenticated) {
    return (
      <LoginGate
        onLogin={() => {
          sessionStorage.setItem(AUTH_KEY, 'true')
          setIsAuthenticated(true)
        }}
        onBack={() => setView('home')}
      />
    )
  }

  function handleLogout() {
    sessionStorage.removeItem(AUTH_KEY)
    setIsAuthenticated(false)
    setView('home')
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Focus Business Hub{titles[view]}</h1>
        <nav className="view-tabs">
          <button onClick={() => setView('home')}>Início</button>
          <button className={view === 'dashboard' ? 'active' : ''} onClick={() => setView('dashboard')}>
            Painel geral
          </button>
          <button className={view === 'booking' ? 'active' : ''} onClick={() => setView('booking')}>
            Agendamento
          </button>
          {isAuthenticated && (
            <button onClick={handleLogout}>Sair</button>
          )}
        </nav>
      </div>

      {view === 'dashboard' && (
        <div className="grid">
          <RoomOccupancyWidget />
          <WorkstationsWidget />
          <RevenueWidget />
          <AgendaWidget />
          <ActiveClientsWidget />
          <OccupancyRateWidget />
          <ReviewsWidget />
          <IdleHoursWidget />
        </div>
      )}

      {view === 'booking' && <BookingFlow />}
    </div>
  )
}

export default App
