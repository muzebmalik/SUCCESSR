import { createContext, useContext, type ReactNode } from 'react'

export type Tab = 'dashboard' | 'progress' | 'goals' | 'wishes' | 'guidance' | 'settings'

const NavigationContext = createContext<((tab: Tab) => void) | null>(null)

export function NavigationProvider({
  children,
  navigate,
}: {
  children: ReactNode
  navigate: (tab: Tab) => void
}) {
  return (
    <NavigationContext.Provider value={navigate}>{children}</NavigationContext.Provider>
  )
}

export function useNavigate() {
  const ctx = useContext(NavigationContext)
  if (!ctx) throw new Error('useNavigate must be used within NavigationProvider')
  return ctx
}
