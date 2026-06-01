import { differenceInCalendarDays, format, parseISO } from 'date-fns'
import type { AppState } from '../types'
import { todayKey } from './dates'

export interface JourneyConnectionStatus {
  hasGoals: boolean
  hasRoutines: boolean
  allTasksLinked: boolean
  allGoalsLinked: boolean
  isFullyConnected: boolean
  unlinkedTaskCount: number
  unlinkedGoalCount: number
}

export function getJourneyConnectionStatus(state: AppState): JourneyConnectionStatus {
  const hasGoals = state.goals.length > 0
  const hasRoutines = state.routines.length > 0

  const allTasks = state.routines.flatMap((r) => r.tasks)
  const tasksNeedingLink = allTasks.filter((t) => !t.goalId)
  const allTasksLinked = allTasks.length > 0 && tasksNeedingLink.length === 0

  const linkedGoalIds = new Set(
    allTasks.map((t) => t.goalId).filter((id): id is string => Boolean(id))
  )
  const unlinkedGoals = state.goals.filter((g) => !linkedGoalIds.has(g.id))
  const allGoalsLinked = hasGoals && unlinkedGoals.length === 0

  const isFullyConnected =
    hasGoals && hasRoutines && allTasksLinked && allGoalsLinked

  return {
    hasGoals,
    hasRoutines,
    allTasksLinked,
    allGoalsLinked,
    isFullyConnected,
    unlinkedTaskCount: tasksNeedingLink.length,
    unlinkedGoalCount: unlinkedGoals.length,
  }
}

export function logHasActivity(log: AppState['dailyLogs'][0]): boolean {
  return Object.keys(log.routineTaskStates).length > 0 || log.completedGoalSteps.length > 0
}

export function hasActivityOnDate(state: AppState, dateKey: string): boolean {
  const log = state.dailyLogs.find((l) => l.date === dateKey)
  return log ? logHasActivity(log) : false
}

export function hasAnyJourneyActivity(state: AppState): boolean {
  return state.dailyLogs.some(logHasActivity)
}

/** First calendar day with logged activity (for backdating journey start). */
export function getFirstActivityDate(state: AppState): string | null {
  const dates = state.dailyLogs
    .filter(logHasActivity)
    .map((l) => l.date)
    .sort()
  return dates[0] ?? null
}

/**
 * Journey may begin when setup is fully connected and user has taken action.
 * Start date = first day that had activity while connected (or today on first qualifying action).
 */
export function resolveJourneyStartDate(state: AppState): string | null {
  if (state.journey?.startDate) return state.journey.startDate

  const connection = getJourneyConnectionStatus(state)
  if (!connection.isFullyConnected) return null
  if (!hasAnyJourneyActivity(state)) return null

  const first = getFirstActivityDate(state)
  const today = todayKey()
  return first ?? today
}

export function getJourneyDayNumber(startDate: string, reference = new Date()): number {
  const today = format(reference, 'yyyy-MM-dd')
  return Math.max(0, differenceInCalendarDays(parseISO(today), parseISO(startDate)))
}

export interface JourneyHeaderInfo {
  dateFormatted: string
  weekday: string
  isoDate: string
  journeyDayLabel: string
  journeyDay: number
  journeyStarted: boolean
  connection: JourneyConnectionStatus
  statusMessage: string
}

export function getJourneyHeaderInfo(state: AppState, reference = new Date()): JourneyHeaderInfo {
  const isoDate = format(reference, 'yyyy-MM-dd')
  const dateFormatted = format(reference, 'dd-MM-yyyy')
  const weekday = format(reference, 'EEEE')
  const connection = getJourneyConnectionStatus(state)
  const startDate = state.journey?.startDate

  if (!startDate) {
    let statusMessage =
      'Day 0 — your journey begins when every goal and routine task is linked, and you complete your first action.'
    if (!connection.hasGoals) {
      statusMessage = 'Add at least one goal, then link your routines to it.'
    } else if (!connection.hasRoutines) {
      statusMessage = 'Create a routine, then link each task to a goal.'
    } else if (!connection.allTasksLinked) {
      statusMessage = `Link ${connection.unlinkedTaskCount} routine task(s) to a goal to continue.`
    } else if (!connection.allGoalsLinked) {
      statusMessage = `Connect ${connection.unlinkedGoalCount} goal(s) from at least one routine task.`
    } else if (!hasAnyJourneyActivity(state)) {
      statusMessage =
        'Everything is connected. Check off one routine task or goal step today to start Day 0.'
    }

    return {
      dateFormatted,
      weekday,
      isoDate,
      journeyDayLabel: 'Day 0',
      journeyDay: 0,
      journeyStarted: false,
      connection,
      statusMessage,
    }
  }

  const journeyDay = getJourneyDayNumber(startDate, reference)
  return {
    dateFormatted,
    weekday,
    isoDate,
    journeyDayLabel: `Day ${journeyDay}`,
    journeyDay,
    journeyStarted: true,
    connection,
    statusMessage:
      journeyDay === 0
        ? 'Day 0 — today you began taking action on your long-term goals.'
        : `${journeyDay} day${journeyDay === 1 ? '' : 's'} since you started your journey.`,
  }
}

export function applyJourneyStart(state: AppState): AppState {
  if (state.journey?.startDate) return state
  const startDate = resolveJourneyStartDate(state)
  if (!startDate) return state
  return { ...state, journey: { startDate } }
}
