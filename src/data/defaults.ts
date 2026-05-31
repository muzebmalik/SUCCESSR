import type { AppState } from '../types'
import { DEFAULT_DAY_BLOCKS } from './dayPlanDefaults'

export const DEFAULT_STATE: AppState = {
  settings: {
    displayName: 'Explorer',
    accent: 'violet',
    colorMode: 'dark',
    morningIntent: 'Show up with intention, one step at a time.',
  },
  goals: [
    {
      id: 'goal-1',
      title: 'Build a healthier rhythm',
      description: 'Small daily habits that compound into lasting energy.',
      color: '#10b981',
      steps: [
        { id: 's1', title: 'Morning stretch (5 min)', cadence: 'daily', completedDates: [] },
        { id: 's2', title: 'Drink water before coffee', cadence: 'daily', completedDates: [] },
        { id: 's3', title: 'Weekly meal prep', cadence: 'weekly', completedDates: [] },
      ],
      createdAt: new Date().toISOString(),
    },
    {
      id: 'goal-2',
      title: 'Learn something meaningful',
      description: 'Grow skills that open new doors.',
      color: '#6366f1',
      steps: [
        { id: 's4', title: 'Study session (30 min)', cadence: 'daily', completedDates: [] },
        { id: 's5', title: 'Review notes & summarize', cadence: 'weekly', completedDates: [] },
      ],
      createdAt: new Date().toISOString(),
    },
  ],
  routines: DEFAULT_DAY_BLOCKS.map(block => ({
    ...block,
    state: 'neutral' as const,
    expanded: false,
    tasks: block.tasks.map(task => ({
      ...task,
      state: 'neutral' as const,
    })),
  })),
  wishes: [
    {
      id: 'w1',
      title: 'Visit Japan in cherry blossom season',
      category: 'Travel',
      notes: 'Kyoto temples, street food, quiet mornings.',
      priority: 'dream',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'w2',
      title: 'Learn to play one song on guitar',
      category: 'Creative',
      notes: 'Start with something simple and beautiful.',
      priority: 'soon',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'w3',
      title: 'Host a cozy dinner for close friends',
      category: 'Connection',
      notes: 'Homemade pasta, candles, no phones at the table.',
      priority: 'someday',
      createdAt: new Date().toISOString(),
    },
  ],
  dailyLogs: [],
}
