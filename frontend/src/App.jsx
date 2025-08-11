import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'
import { Home, Users, Calendar, Image, Euro, Heart, MessageCircle, User, Settings } from 'lucide-react'
import Dashboard from './components/Dashboard'
import Teams from './components/Teams'
import CalendarPage from './components/CalendarPage'
import Gallery from './components/Gallery'
import Budget from './components/Budget'
import Volunteers from './components/Volunteers'
import Messages from './components/Messages'
import Profile from './components/Profile'
import DataEntry from './components/DataEntry'
import './App.css'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container flex h-14 items-center">
            <div className="mr-4 hidden md:flex">
              <NavLink to="/" className="mr-6 flex items-center space-x-2">
                <span className="hidden font-bold sm:inline-block">
                  TAM Community
                </span>
              </NavLink>
              <nav className="flex items-center space-x-6 text-sm font-medium">
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `transition-colors hover:text-foreground/80 ${
                      isActive ? 'text-foreground' : 'text-foreground/60'
                    }`
                  }
                >
                  Dashboard
                </NavLink>
                <NavLink
                  to="/teams"
                  className={({ isActive }) =>
                    `transition-colors hover:text-foreground/80 ${
                      isActive ? 'text-foreground' : 'text-foreground/60'
                    }`
                  }
                >
                  Team
                </NavLink>
                <NavLink
                  to="/calendar"
                  className={({ isActive }) =>
                    `transition-colors hover:text-foreground/80 ${
                      isActive ? 'text-foreground' : 'text-foreground/60'
                    }`
                  }
                >
                  Calendario
                </NavLink>
                <NavLink
                  to="/gallery"
                  className={({ isActive }) =>
                    `transition-colors hover:text-foreground/80 ${
                      isActive ? 'text-foreground' : 'text-foreground/60'
                    }`
                  }
                >
                  Galleria
                </NavLink>
                <NavLink
                  to="/budget"
                  className={({ isActive }) =>
                    `transition-colors hover:text-foreground/80 ${
                      isActive ? 'text-foreground' : 'text-foreground/60'
                    }`
                  }
                >
                  Budget
                </NavLink>
                <NavLink
                  to="/volunteers"
                  className={({ isActive }) =>
                    `transition-colors hover:text-foreground/80 ${
                      isActive ? 'text-foreground' : 'text-foreground/60'
                    }`
                  }
                >
                  Volontari
                </NavLink>
                <NavLink
                  to="/messages"
                  className={({ isActive }) =>
                    `transition-colors hover:text-foreground/80 ${
                      isActive ? 'text-foreground' : 'text-foreground/60'
                    }`
                  }
                >
                  Messaggi
                </NavLink>
                <NavLink
                  to="/profile"
                  className={({ isActive }) =>
                    `transition-colors hover:text-foreground/80 ${
                      isActive ? 'text-foreground' : 'text-foreground/60'
                    }`
                  }
                >
                  Profilo
                </NavLink>
                <NavLink
                  to="/dataentry"
                  className={({ isActive }) =>
                    `transition-colors hover:text-foreground/80 ${
                      isActive ? 'text-foreground' : 'text-foreground/60'
                    }`
                  }
                >
                  Gestione Dati
                </NavLink>
              </nav>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/budget" element={<Budget />} />
            <Route path="/volunteers" element={<Volunteers />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/dataentry" element={<DataEntry />} />
          </Routes>
        </main>

        {/* Mobile Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t md:hidden">
          <div className="grid grid-cols-5 h-16">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `flex flex-col items-center justify-center space-y-1 ${
                  isActive ? 'text-primary' : 'text-muted-foreground'
                }`
              }
            >
              <Home size={18} />
              <span className="text-xs">Home</span>
            </NavLink>
            <NavLink
              to="/teams"
              className={({ isActive }) =>
                `flex flex-col items-center justify-center space-y-1 ${
                  isActive ? 'text-primary' : 'text-muted-foreground'
                }`
              }
            >
              <Users size={18} />
              <span className="text-xs">Team</span>
            </NavLink>
            <NavLink
              to="/calendar"
              className={({ isActive }) =>
                `flex flex-col items-center justify-center space-y-1 ${
                  isActive ? 'text-primary' : 'text-muted-foreground'
                }`
              }
            >
              <Calendar size={18} />
              <span className="text-xs">Calendario</span>
            </NavLink>
            <NavLink
              to="/dataentry"
              className={({ isActive }) =>
                `flex flex-col items-center justify-center space-y-1 ${
                  isActive ? 'text-primary' : 'text-muted-foreground'
                }`
              }
            >
              <Settings size={18} />
              <span className="text-xs">Gestione</span>
            </NavLink>
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                `flex flex-col items-center justify-center space-y-1 ${
                  isActive ? 'text-primary' : 'text-muted-foreground'
                }`
              }
            >
              <User size={18} />
              <span className="text-xs">Profilo</span>
            </NavLink>
          </div>
        </nav>

        {/* Footer */}
        <footer className="border-t py-6 md:py-0 mb-16 md:mb-0">
          <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
            <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
              <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
                © 2025 TAM Community. Costruito con ❤️ per la comunità.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  )
}

export default App

