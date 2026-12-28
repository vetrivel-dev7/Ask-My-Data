
import { BrowserRouter, Routes, Route, NavLink, Outlet } from 'react-router-dom'
import {
  LayoutDashboard,
  MessageSquareText,
  History as HistoryIcon,
  Database,
  Settings,
  Sparkles,
  Bell,
  Search,
  ChevronDown,
} from 'lucide-react'

import Dashboard from './pages/Dashboard'
import Assistant from './pages/Assistant'
import History from './pages/History'
import SettingsPage from './pages/Settings'

function AppLayout() {
  const navigation = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'AI Assistant', path: '/assistant', icon: MessageSquareText },
    { name: 'Query History', path: '/history', icon: HistoryIcon },
  ]

  return (
    <div className="min-h-screen bg-[#080d18] text-slate-200 md:flex">
      <aside className="w-full border-b border-white/10 bg-[#0d1422] p-5 md:min-h-screen md:w-64 md:border-b-0 md:border-r">
        <div className="mb-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400 text-slate-950">
            <Database size={22} />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-wide text-white">AskMyData</h1>
            <p className="text-xs text-slate-500">AI DATA ASSISTANT</p>
          </div>
        </div>

        <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
          Workspace
        </p>

        <nav className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${isActive
                    ? 'bg-cyan-400/10 text-cyan-300'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                <Icon size={19} />
                {item.name}
              </NavLink>
            )
          })}
        </nav>

        <div className="mt-10 border-t border-white/10 pt-6">
          <NavLink
            to="/settings"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 hover:bg-white/5 hover:text-white"
          >
            <Settings size={19} />
            Settings
          </NavLink>
        </div>

        <div className="mt-10 rounded-2xl border border-cyan-400/10 bg-cyan-400/5 p-4">
          <Sparkles className="mb-3 text-cyan-300" size={22} />
          <p className="text-sm font-semibold text-white">AskMyData AI</p>
          <p className="mt-1 text-xs leading-5 text-slate-400">
            Turn your business questions into meaningful insights.
          </p>
        </div>
      </aside>

      <main className="min-w-0 flex-1">
        <header className="flex min-h-20 flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-4 md:px-8">
          <div>
            <p className="text-sm text-slate-500">Workspace / Overview</p>
            <h2 className="text-xl font-semibold text-white">AskMyData Workspace</h2>
          </div>

          <div className="flex items-center gap-4">
            <button className="text-slate-400 transition hover:text-white">
              <Search size={20} />
            </button>
            <button className="text-slate-400 transition hover:text-white">
              <Bell size={20} />
            </button>
            <div className="flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-400/15 text-sm font-bold text-cyan-300">
                A
              </div>
              <span className="hidden text-sm text-white sm:block">Workspace</span>
              <ChevronDown size={15} className="text-slate-500" />
            </div>
          </div>
        </header>

        <section className="p-5 md:p-8">
          <Outlet />
        </section>
      </main>
    </div>
  )
}

function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-4xl font-bold text-red-400">404</h1>
      <p className="mt-3 text-slate-400">Page not found.</p>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/assistant" element={<Assistant />} />
          <Route path="/history" element={<History />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
