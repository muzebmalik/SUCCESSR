import type { AppState } from '../types'
import { getWeekDays, todayKey } from './dates'

export function getTodayLog(state: AppState) {
  const key = todayKey()
  return state.dailyLogs.find((l) => l.date === key) ?? {
    date: key,
    routineTaskStates: {},
    routineBlockStates: {},
    completedGoalSteps: [],
  }
}

export function computeStreak(dailyLogs: AppState['dailyLogs']): number {
  const sorted = [...dailyLogs]
    .filter((l) => Object.keys(l.routineTaskStates).length > 0 || l.completedGoalSteps.length > 0)
    .map((l) => l.date)
    .sort()
    .reverse()

  if (sorted.length === 0) return 0

  let streak = 0
  const today = todayKey()
  let cursor = new Date(today)

  const hasActivity = (date: string) =>
    dailyLogs.some(
      (l) =>
        l.date === date &&
        (Object.keys(l.routineTaskStates).length > 0 || l.completedGoalSteps.length > 0)
    )

  if (!hasActivity(today)) {
    cursor.setDate(cursor.getDate() - 1)
  }

  for (let i = 0; i < 365; i++) {
    const key = cursor.toISOString().slice(0, 10)
    if (hasActivity(key)) {
      streak++
      cursor.setDate(cursor.getDate() - 1)
    } else {
      break
    }
  }
  return streak
}

export function getWeeklyCompletionData(state: AppState) {
  const days = getWeekDays()
  const totalRoutineTasks = state.routines.reduce((s, r) => s + r.tasks.length, 0) || 1
  const totalGoalSteps = state.goals.reduce((s, g) => s + g.steps.length, 0) || 1
  const denom = totalRoutineTasks + totalGoalSteps

  return days.map(({ key, label }) => {
    const log = state.dailyLogs.find((l) => l.date === key)
    const done =
      (Object.keys(log?.routineTaskStates ?? {}).length) + (log?.completedGoalSteps.length ?? 0)
    return {
      day: label,
      completed: done,
      percent: Math.min(100, Math.round((done / denom) * 100)),
    }
  })
}

export function getGoalProgress(goal: AppState['goals'][0]): number {
  if (goal.steps.length === 0) return 0
  const today = todayKey()
  const done = goal.steps.filter((s) => s.completedDates.includes(today)).length
  return Math.round((done / goal.steps.length) * 100)
}

export function getTodayRoutineProgress(state: AppState, dow: number): number {
  const blocks = state.routines.filter((b) => b.activeDays.includes(dow))
  const tasks = blocks.flatMap((b) => b.tasks)
  if (tasks.length === 0) return 0
  const log = state.dailyLogs.find((l) => l.date === todayKey())
  const done = tasks.filter((t) => log?.routineTaskStates[t.id] === 'completed').length
  return Math.round((done / tasks.length) * 100)
}

export function getOverallProgress(state: AppState, dow = new Date().getDay()): number {
  const routinePct = getTodayRoutineProgress(state, dow)
  const allSteps = state.goals.flatMap((g) => g.steps)
  if (allSteps.length === 0) return routinePct
  const today = todayKey()
  const goalDone = allSteps.filter((s) => s.completedDates.includes(today)).length
  const goalPct = Math.round((goalDone / allSteps.length) * 100)
  if (state.routines.flatMap((b) => b.tasks).length === 0) return goalPct
  return Math.round((routinePct + goalPct) / 2)
}
