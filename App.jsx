import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Gainers   from './pages/Gainers'
import StockAlerts from './pages/StockAlerts'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">

        {/* ── Sidebar ── */}
        <aside className="sidebar">
          <div className="sidebar-logo">
            <div className="logo-icon">📈</div>
            <div className="logo-name">MarketLens</div>
            <div className="logo-sub">NSE / BSE Analyzer</div>
          </div>

          <nav className="sidebar-nav">
            <div className="nav-section-label">Overview</div>

            <NavLink
              to="/"
              className={({ isActive }) =>
                'nav-link' + (isActive ? ' active' : '')
              }
            >
              <span className="nav-icon">⬡</span>
              Dashboard
            </NavLink>

            <NavLink
              to="/gainers"
              className={({ isActive }) =>
                'nav-link' + (isActive ? ' active' : '')
              }
            >
              <span className="nav-icon">📈</span>
              Gainers & Losers
            </NavLink>

            <NavLink
              to="/stocks"
              className={({ isActive }) =>
                'nav-link' + (isActive ? ' active' : '')
              }
            >
              <span className="nav-icon">🎯</span>
              Stock Alerts
            </NavLink>

          </nav>

          <div className="sidebar-footer">
            <p>Educational use only.</p>
            <p>Not SEBI-registered advice.</p>
          </div>
        </aside>

        {/* ── Main content ── */}
        <main className="main">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/gainers" element={<Gainers />} />
            <Route path="/stocks" element={<StockAlerts />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  )
}