import { DEFAULT_STATE } from '../data/defaults'
import { DEFAULT_DAY_BLOCKS } from '../data/dayPlanDefaults'
import type { AppState, RoutineBlock } from '../types'

function isRoutineBlock(r: unknown): r is RoutineBlock {
  return (
    typeof r === 'object' &&
    r !== null &&
    'startTime' in r &&
    'endTime' in r &&
    typeof (r as RoutineBlock).startTime === 'string'
  )
}

export function normalizeAppState(parsed: Partial<AppState>): AppState {
  const routines =
    parsed.routines?.length && parsed.routines.every(isRoutineBlock)
      ? parsed.routines
      : DEFAULT_DAY_BLOCKS

  return {
    ...DEFAULT_STATE,
    ...parsed,
    settings: { ...DEFAULT_STATE.settings, ...parsed.settings },
    goals: parsed.goals?.length ? parsed.goals : DEFAULT_STATE.goals,
    routines,
    wishes: parsed.wishes ?? DEFAULT_STATE.wishes,
    dailyLogs: parsed.dailyLogs ?? [],
    journey: parsed.journey,
  }
}
