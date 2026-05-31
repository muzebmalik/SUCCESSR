export type AccentTheme = 'violet' | 'cyan' | 'rose' | 'amber' | 'emerald'

export type GoalCadence = 'daily' | 'weekly'

export type CompletionState = 'completed' | 'missed' | 'neutral'

export type RoutineCategory =
  | 'sleep'
  | 'wake'
  | 'fitness'
  | 'recovery'
  | 'deepwork'
  | 'business'
  | 'meal'
  | 'learning'
  | 'refresh'
  | 'skills'
  | 'family'
  | 'shutdown'
  | 'custom'

/** Small action inside a time block — linked to long-term goals. */
export interface RoutineTask {
  id: string
  title: string
  goalId?: string
  order: number
  state: CompletionState
}

/**
 * Sub-routine = big time block on the day timeline.
 * The full day is one life routine made of these blocks.
 */
export interface RoutineBlock {
  id: string
  name: string
  category: RoutineCategory
  color: string
  icon: string
  startTime: string
  endTime: string
  goalId?: string
  tasks: RoutineTask[]
  activeDays: number[]
  state: CompletionState
  expanded: boolean
}

export interface GoalStep {
  id: string
  title: string
  cadence: GoalCadence
  completedDates: string[]
}

export interface Goal {
  id: string
  title: string
  description: string
  color: string
  targetDate?: string
  steps: GoalStep[]
  createdAt: string
}

export interface WishItem {
  id: string
  title: string
  category: string
  notes: string
  priority: 'dream' | 'soon' | 'someday'
  createdAt: string
}

export interface DailyLog {
  date: string
  routineTaskStates: Record<string, CompletionState>
  routineBlockStates: Record<string, CompletionState>
  completedGoalSteps: string[]
}

export type ColorMode = 'light' | 'dark'

export interface AppSettings {
  displayName: string
  accent: AccentTheme
  colorMode: ColorMode
  morningIntent?: string
}

export interface JourneyState {
  startDate: string
}

export interface AppState {
  settings: AppSettings
  goals: Goal[]
  /** Time blocks that structure the full day (sub-routines). */
  routines: RoutineBlock[]
  wishes: WishItem[]
  dailyLogs: DailyLog[]
  journey?: JourneyState
}
