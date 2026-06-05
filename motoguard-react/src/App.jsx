import { useId, useMemo, useState } from 'react'
import {
  AlertTriangle,
  Car,
  LogOut,
  MapPin,
  PhoneCall,
  Shield,
  User,
} from 'lucide-react'
import './App.css'

function LoginPage({ onLogin }) {
  const usernameId = useId()
  const passwordId = useId()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const canSubmit = useMemo(
    () => username.trim().length > 0 && password.length > 0,
    [username, password],
  )

  return (
    <div className="loginScreen">
      <div className="loginCard" role="region" aria-label="Login">
        <div className="loginBrand">
          <div className="loginLogo" aria-hidden="true">
            <Shield size={18} />
          </div>
          <div className="loginBrandText">
            <div className="loginTitle">MotoGuard</div>
            <div className="loginSubtitle">Secure access to your dashboard</div>
          </div>
        </div>

        <form
          className="loginForm"
          onSubmit={(e) => {
            e.preventDefault()
            onLogin()
          }}
        >
          <div className="loginField">
            <label htmlFor={usernameId}>Username</label>
            <div className="loginInputWrap">
              <User size={18} aria-hidden="true" />
              <input
                id={usernameId}
                name="username"
                type="text"
                autoComplete="username"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
          </div>

          <div className="loginField">
            <label htmlFor={passwordId}>Password</label>
            <div className="loginInputWrap">
              <Shield size={18} aria-hidden="true" />
              <input
                id={passwordId}
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button className="loginButton" type="submit" disabled={!canSubmit}>
            Login
          </button>

          <div className="loginHint">
            Mock login only (no validation yet).
          </div>
        </form>
      </div>
    </div>
  )
}

function Dashboard({ onLogout }) {
  return (
    <div className="dashboardScreen">
      <header className="dashboardHeader">
        <div className="dashboardTitleWrap">
          <div className="dashboardTitle">MotoGuard</div>
          <div className="dashboardTag">Driver Safety Dashboard</div>
        </div>
        <button className="logoutButton" type="button" onClick={onLogout}>
          <LogOut size={18} aria-hidden="true" />
          Logout
        </button>
      </header>

      <main className="dashboardMain">
        <section className="sosSection" aria-label="Emergency controls">
          <button
            className="sosButton"
            type="button"
            onClick={() => {
              // Mock action: you can wire this to real SOS logic later.
              window.alert('SOS activated (mock).')
            }}
          >
            <span className="sosIcon" aria-hidden="true">
              <AlertTriangle size={18} />
            </span>
            SOS
            <span className="sosSub">Emergency Assistance</span>
          </button>
        </section>

        <section className="dashGrid" aria-label="Dashboard cards">
          <div className="dashCard">
            <div className="dashCardHeader">
              <div className="dashCardIcon" aria-hidden="true">
                <MapPin size={18} />
              </div>
              <div className="dashCardTitle">Live Location</div>
            </div>
            <div className="dashCardBody">
              <div className="dashStat">
                <div className="dashStatLabel">Status</div>
                <div className="dashStatValue ok">Tracking active</div>
              </div>
              <div className="dashMeta">
                Last update: just now
              </div>
            </div>
          </div>

          <div className="dashCard">
            <div className="dashCardHeader">
              <div className="dashCardIcon" aria-hidden="true">
                <Car size={18} />
              </div>
              <div className="dashCardTitle">Ride Summary</div>
            </div>
            <div className="dashCardBody">
              <div className="dashSplit">
                <div className="dashPill">
                  <div className="dashPillLabel">Speed</div>
                  <div className="dashPillValue">42 km/h</div>
                </div>
                <div className="dashPill">
                  <div className="dashPillLabel">ETA</div>
                  <div className="dashPillValue">18 min</div>
                </div>
              </div>
              <div className="dashMeta">
                Safety score: <span className="ok">Good</span>
              </div>
            </div>
          </div>

          <div className="dashCard">
            <div className="dashCardHeader">
              <div className="dashCardIcon" aria-hidden="true">
                <PhoneCall size={18} />
              </div>
              <div className="dashCardTitle">Emergency Contacts</div>
            </div>
            <div className="dashCardBody">
              <div className="dashList">
                <div className="dashListRow">
                  <div className="dashListKey">Primary</div>
                  <div className="dashListVal">+1 (555) 010-1010</div>
                </div>
                <div className="dashListRow">
                  <div className="dashListKey">Secondary</div>
                  <div className="dashListVal">+1 (555) 010-2020</div>
                </div>
              </div>
              <button
                className="secondaryButton"
                type="button"
                onClick={() => window.alert('Calling primary contact (mock).')}
              >
                Call Primary (mock)
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />
  }

  return <Dashboard onLogout={() => setIsLoggedIn(false)} />
}
