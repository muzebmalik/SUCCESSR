import { AnimatePresence, motion } from 'framer-motion'
import { format } from 'date-fns'
import {
  Compass,
  Heart,
  LayoutDashboard,
  Moon,
  TrendingUp,
  Settings as SettingsIcon,
  Sparkles,
  Sun,
  Target,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useApp } from './store/AppContext'
import { NavigationProvider, type Tab } from './store/NavigationContext'
import { Dashboard } from './sections/Dashboard'
import { Goals } from './sections/Goals'
import { Guidance } from './sections/Guidance'
import { Progress } from './sections/Progress'
import { Settings } from './sections/Settings'
import { Wishes } from './sections/Wishes'

const NAV: {
  id: Tab
  label: string
  hint: string
  Icon: typeof LayoutDashboard
}[] = [
  { id: 'dashboard', label: 'Today', hint: 'Routines & daily action', Icon: LayoutDashboard },
  { id: 'progress', label: 'Progress', hint: 'Streaks & charts', Icon: TrendingUp },
  { id: 'goals', label: 'Goals', hint: 'Big picture steps', Icon: Target },
  { id: 'wishes', label: 'Wishes', hint: 'Dreams & joys', Icon: Heart },
  { id: 'guidance', label: 'Guide me', hint: 'When you feel stuck', Icon: Compass },
  { id: 'settings', label: 'Profile', hint: 'Look & feel', Icon: SettingsIcon },
]

export default function App() {
  const { state, updateSettings } = useApp()
  const [tab, setTab] = useState<Tab>('dashboard')

  useEffect(() => {
    document.documentElement.dataset.accent = state.settings.accent
    document.documentElement.dataset.theme = state.settings.colorMode ?? 'light'
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) {
      meta.setAttribute(
        'content',
        state.settings.colorMode === 'dark' ? '#0C0E14' : '#F7F5F2'
      )
    }
  }, [state.settings.accent, state.settings.colorMode])

  const ActiveSection = {
    dashboard: Dashboard,
    progress: Progress,
    goals: Goals,
    wishes: Wishes,
    guidance: Guidance,
    settings: Settings,
  }[tab]

  const toggleTheme = () => {
    updateSettings({
      colorMode: state.settings.colorMode === 'dark' ? 'light' : 'dark',
    })
  }

  return (
    <NavigationProvider navigate={setTab}>
      <div className="app">
        <div className="app__ambient" aria-hidden>
          <div className="ambient ambient--1" />
          <div className="ambient ambient--2" />
        </div>

        <aside className="sidebar">
          <div className="sidebar__brand">
            <div className="brand-mark">
              <Sparkles size={18} strokeWidth={2.5} />
            </div>
            <div>
              <span className="brand-name">SUCCESSR</span>
              <span className="brand-tag">Your daily compass</span>
            </div>
          </div>

          <nav className="sidebar__nav" aria-label="Main">
            {NAV.map(({ id, label, hint, Icon }) => (
              <button
                key={id}
                className={`nav-link ${tab === id ? 'nav-link--active' : ''}`}
                onClick={() => setTab(id)}
                type="button"
              >
                <span className="nav-link__icon">
                  <Icon size={18} strokeWidth={2} />
                </span>
                <span className="nav-link__text">
                  <span className="nav-link__label">{label}</span>
                  <span className="nav-link__hint">{hint}</span>
                </span>
                {tab === id && (
                  <motion.span
                    className="nav-link__bar"
                    layoutId="nav-bar"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
              </button>
            ))}
          </nav>

          <div className="sidebar__foot">
            <p className="sidebar__privacy">Private · saved on this device only</p>
          </div>
        </aside>

        <div className="shell">
          <header className={`topbar ${tab === 'dashboard' ? 'topbar--today' : ''}`}>
            {tab !== 'dashboard' && (
              <div className="topbar__date">
                <time dateTime={format(new Date(), 'yyyy-MM-dd')}>
                  {format(new Date(), 'EEEE, MMMM d')}
                </time>
              </div>
            )}
            <div className="topbar__actions">
              <button
                className="theme-toggle"
                onClick={toggleTheme}
                type="button"
                aria-label={
                  state.settings.colorMode === 'dark'
                    ? 'Switch to light mode'
                    : 'Switch to dark mode'
                }
              >
                {state.settings.colorMode === 'dark' ? (
                  <Sun size={18} />
                ) : (
                  <Moon size={18} />
                )}
              </button>
            </div>
          </header>

          <main className="main">
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                className="main__view"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <ActiveSection />
              </motion.div>
            </AnimatePresence>
          </main>
        </div>

        <nav className="tabbar" aria-label="Mobile navigation">
          {NAV.map(({ id, label, Icon }) => (
            <button
              key={id}
              className={`tabbar__item ${tab === id ? 'tabbar__item--on' : ''}`}
              onClick={() => setTab(id)}
              type="button"
            >
              <Icon size={22} strokeWidth={tab === id ? 2.5 : 2} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </div>
    </NavigationProvider>
  )
}
