import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { BLOCK_TEMPLATES, templateToBlock } from '../data/blockTemplates'
import { DEFAULT_STATE } from '../data/defaults'
import type {
  AppState,
  AppSettings,
  CompletionState,
  Goal,
  GoalStep,
  RoutineBlock,
  RoutineTask,
  WishItem,
} from '../types'
import { todayKey } from '../utils/dates'
import { applyJourneyStart } from '../utils/journey'
import { normalizeAppState } from '../utils/migrate'

const STORAGE_KEY = 'northstar-organizer-v2'

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const loaded = normalizeAppState(JSON.parse(raw) as Partial<AppState>)
      // Migrate old data to new state system
      return migrateToStateSystem(loaded)
    }
    const legacy = localStorage.getItem('northstar-organizer-v1')
    if (legacy) {
      const loaded = normalizeAppState(JSON.parse(legacy) as Partial<AppState>)
      return migrateToStateSystem(loaded)
    }
  } catch {
    /* use defaults */
  }
  return DEFAULT_STATE
}

// Migrate old data to new state system
function migrateToStateSystem(state: Partial<AppState>): AppState {
  const migrated: AppState = {
    settings: state.settings ?? DEFAULT_STATE.settings,
    goals: state.goals ?? DEFAULT_STATE.goals,
    routines: (state.routines ?? DEFAULT_STATE.routines).map(block => ({
      ...block,
      state: 'neutral',
      expanded: false,
      tasks: block.tasks.map(task => ({
        ...task,
        state: 'neutral',
      })),
    })),
    wishes: state.wishes ?? DEFAULT_STATE.wishes,
    dailyLogs: (state.dailyLogs ?? []).map(log => ({
      date: log.date,
      routineTaskStates: {},
      routineBlockStates: {},
      completedGoalSteps: log.completedGoalSteps ?? [],
    })),
    journey: state.journey,
  }
  return applyJourneyStart(migrated)
}

function uid(): string {
  return crypto.randomUUID()
}

interface AppContextValue {
  state: AppState
  updateSettings: (patch: Partial<AppSettings>) => void
  addGoal: (goal: Omit<Goal, 'id' | 'createdAt' | 'steps'> & { steps?: GoalStep[] }) => void
  updateGoal: (id: string, patch: Partial<Goal>) => void
  removeGoal: (id: string) => void
  addGoalStep: (goalId: string, step: Omit<GoalStep, 'id' | 'completedDates'>) => void
  toggleGoalStep: (goalId: string, stepId: string) => void
  addRoutineBlock: (block: Omit<RoutineBlock, 'id'>) => void
  updateRoutineBlock: (id: string, patch: Partial<RoutineBlock>) => void
  removeRoutineBlock: (id: string) => void
  duplicateRoutineBlock: (id: string) => void
  addBlockFromTemplate: (templateId: string, goalId?: string) => void
  addRoutineTask: (blockId: string, task: Omit<RoutineTask, 'id' | 'order'>) => void
  removeRoutineTask: (blockId: string, taskId: string) => void
  toggleRoutineTask: (blockId: string, taskId: string) => void
  toggleRoutineBlock: (blockId: string) => void
  toggleRoutineBlockState: (blockId: string) => void
  toggleRoutineTaskState: (blockId: string, taskId: string) => void
  toggleRoutineExpanded: (blockId: string) => void
  reorderRoutineTasks: (blockId: string, taskIds: string[]) => void
  addWish: (wish: Omit<WishItem, 'id' | 'createdAt'>) => void
  updateWish: (id: string, patch: Partial<WishItem>) => void
  removeWish: (id: string) => void
  getRoutineTaskState: (taskId: string) => CompletionState
  getRoutineBlockState: (blockId: string) => CompletionState
  isGoalStepDoneToday: (stepId: string) => boolean
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => applyJourneyStart(loadState()))

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  useEffect(() => {
    setState((prev) => {
      const next = applyJourneyStart(prev)
      return next === prev ? prev : next
    })
  }, [state.goals, state.routines, state.dailyLogs])

  const upsertTodayLog = useCallback(
    (updater: (log: AppState['dailyLogs'][0]) => AppState['dailyLogs'][0]) => {
      setState((prev) => {
        const key = todayKey()
        const idx = prev.dailyLogs.findIndex((l) => l.date === key)
        const base =
          idx >= 0
            ? prev.dailyLogs[idx]
            : { date: key, routineTaskStates: {}, routineBlockStates: {}, completedGoalSteps: [] }
        const updated = updater(base)
        const logs = [...prev.dailyLogs]
        if (idx >= 0) logs[idx] = updated
        else logs.push(updated)
        return applyJourneyStart({ ...prev, dailyLogs: logs })
      })
    },
    []
  )

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setState((prev) => ({ ...prev, settings: { ...prev.settings, ...patch } }))
  }, [])

  const addGoal = useCallback(
    (goal: Omit<Goal, 'id' | 'createdAt' | 'steps'> & { steps?: GoalStep[] }) => {
      setState((prev) => ({
        ...prev,
        goals: [
          ...prev.goals,
          {
            ...goal,
            id: uid(),
            createdAt: new Date().toISOString(),
            steps: goal.steps ?? [],
          },
        ],
      }))
    },
    []
  )

  const updateGoal = useCallback((id: string, patch: Partial<Goal>) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.map((g) => (g.id === id ? { ...g, ...patch } : g)),
    }))
  }, [])

  const removeGoal = useCallback((id: string) => {
    setState((prev) => ({ ...prev, goals: prev.goals.filter((g) => g.id !== id) }))
  }, [])

  const addGoalStep = useCallback(
    (goalId: string, step: Omit<GoalStep, 'id' | 'completedDates'>) => {
      setState((prev) => ({
        ...prev,
        goals: prev.goals.map((g) =>
          g.id === goalId
            ? { ...g, steps: [...g.steps, { ...step, id: uid(), completedDates: [] }] }
            : g
        ),
      }))
    },
    []
  )

  const toggleGoalStep = useCallback(
    (goalId: string, stepId: string) => {
      const key = todayKey()
      setState((prev) => {
        const goals = prev.goals.map((g) => {
          if (g.id !== goalId) return g
          return {
            ...g,
            steps: g.steps.map((s) => {
              if (s.id !== stepId) return s
              const has = s.completedDates.includes(key)
              return {
                ...s,
                completedDates: has
                  ? s.completedDates.filter((d) => d !== key)
                  : [...s.completedDates, key],
              }
            }),
          }
        })
        return { ...prev, goals }
      })
      upsertTodayLog((log) => {
        const has = log.completedGoalSteps.includes(stepId)
        return {
          ...log,
          completedGoalSteps: has
            ? log.completedGoalSteps.filter((id) => id !== stepId)
            : [...log.completedGoalSteps, stepId],
        }
      })
    },
    [upsertTodayLog]
  )

  const addRoutineBlock = useCallback((block: Omit<RoutineBlock, 'id'>) => {
    setState((prev) => ({
      ...prev,
      routines: [...prev.routines, { ...block, id: uid() }],
    }))
  }, [])

  const updateRoutineBlock = useCallback((id: string, patch: Partial<RoutineBlock>) => {
    setState((prev) => ({
      ...prev,
      routines: prev.routines.map((b) => (b.id === id ? { ...b, ...patch } : b)),
    }))
  }, [])

  const removeRoutineBlock = useCallback((id: string) => {
    setState((prev) => ({ ...prev, routines: prev.routines.filter((b) => b.id !== id) }))
  }, [])

  const duplicateRoutineBlock = useCallback((id: string) => {
    setState((prev) => {
      const source = prev.routines.find((b) => b.id === id)
      if (!source) return prev
      const copy: RoutineBlock = {
        ...source,
        id: uid(),
        name: `${source.name} (copy)`,
        tasks: source.tasks.map((t) => ({ ...t, id: uid() })),
      }
      return { ...prev, routines: [...prev.routines, copy] }
    })
  }, [])

  const addBlockFromTemplate = useCallback((templateId: string, goalId?: string) => {
    const template = BLOCK_TEMPLATES.find((t) => t.id === templateId)
    if (!template) return
    setState((prev) => ({
      ...prev,
      routines: [...prev.routines, { ...templateToBlock(template, goalId), id: uid() }],
    }))
  }, [])

  const addRoutineTask = useCallback(
    (blockId: string, task: Omit<RoutineTask, 'id' | 'order'>) => {
      setState((prev) => ({
        ...prev,
        routines: prev.routines.map((b) =>
          b.id === blockId
            ? {
                ...b,
                tasks: [
                  ...b.tasks,
                  { ...task, id: uid(), order: b.tasks.length },
                ],
              }
            : b
        ),
      }))
    },
    []
  )

  const removeRoutineTask = useCallback((blockId: string, taskId: string) => {
    setState((prev) => ({
      ...prev,
      routines: prev.routines.map((b) =>
        b.id === blockId
          ? { ...b, tasks: b.tasks.filter((t) => t.id !== taskId) }
          : b
      ),
    }))
  }, [])

  const toggleRoutineTask = useCallback(
    (_blockId: string, _taskId: string) => {
      // Deprecated - use toggleRoutineTaskState instead
    },
    []
  )

  // Cycle through states: neutral -> completed -> missed -> neutral
  const cycleState = useCallback((currentState: CompletionState): CompletionState => {
    if (currentState === 'neutral') return 'completed'
    if (currentState === 'completed') return 'missed'
    return 'neutral'
  }, [])

  const toggleRoutineTaskState = useCallback(
    (blockId: string, taskId: string) => {
      setState((prev) => {
        const block = prev.routines.find((b) => b.id === blockId)
        if (!block) return prev

        const task = block.tasks.find((t) => t.id === taskId)
        if (!task) return prev

        const newState = cycleState(task.state)

        // Update task state in the block
        const updatedRoutines = prev.routines.map((b) =>
          b.id === blockId
            ? {
                ...b,
                tasks: b.tasks.map((t) =>
                  t.id === taskId ? { ...t, state: newState } : t
                ),
              }
            : b
        )

        // Update daily log
        const key = todayKey()
        const idx = prev.dailyLogs.findIndex((l) => l.date === key)
        const base =
          idx >= 0
            ? prev.dailyLogs[idx]
            : { date: key, routineTaskStates: {}, routineBlockStates: {}, completedGoalSteps: [] }

        const updatedLog = {
          ...base,
          routineTaskStates: {
            ...base.routineTaskStates,
            [taskId]: newState,
          },
        }

        const logs = [...prev.dailyLogs]
        if (idx >= 0) logs[idx] = updatedLog
        else logs.push(updatedLog)

        // Auto-update parent routine state based on tasks
        const updatedBlock = updatedRoutines.find((b) => b.id === blockId)!
        let newBlockState: CompletionState = 'neutral'

        if (updatedBlock.tasks.length === 0) {
          // If no tasks, keep current state or cycle it
          newBlockState = cycleState(updatedBlock.state)
        } else {
          // If has tasks, check if all are completed
          const allCompleted = updatedBlock.tasks.every((t) => t.state === 'completed')
          const anyMissed = updatedBlock.tasks.some((t) => t.state === 'missed')

          if (allCompleted) {
            newBlockState = 'completed'
          } else if (anyMissed) {
            newBlockState = 'missed'
          } else {
            newBlockState = 'neutral'
          }
        }

        // Update routine block state
        const finalRoutines = updatedRoutines.map((b) =>
          b.id === blockId ? { ...b, state: newBlockState } : b
        )

        // Update routine block state in daily log
        const finalLog = {
          ...updatedLog,
          routineBlockStates: {
            ...updatedLog.routineBlockStates,
            [blockId]: newBlockState,
          },
        }

        const finalLogs = [...logs]
        if (idx >= 0) finalLogs[idx] = finalLog
        else finalLogs.push(finalLog)

        return { ...prev, routines: finalRoutines, dailyLogs: finalLogs }
      })
    },
    [cycleState]
  )

  const toggleRoutineBlockState = useCallback(
    (blockId: string) => {
      setState((prev) => {
        const block = prev.routines.find((b) => b.id === blockId)
        if (!block) return prev

        // Only cycle state if block has no tasks
        if (block.tasks.length > 0) return prev

        const newState = cycleState(block.state)

        const updatedRoutines = prev.routines.map((b) =>
          b.id === blockId ? { ...b, state: newState } : b
        )

        // Update daily log
        const key = todayKey()
        const idx = prev.dailyLogs.findIndex((l) => l.date === key)
        const base =
          idx >= 0
            ? prev.dailyLogs[idx]
            : { date: key, routineTaskStates: {}, routineBlockStates: {}, completedGoalSteps: [] }

        const updatedLog = {
          ...base,
          routineBlockStates: {
            ...base.routineBlockStates,
            [blockId]: newState,
          },
        }

        const logs = [...prev.dailyLogs]
        if (idx >= 0) logs[idx] = updatedLog
        else logs.push(updatedLog)

        return { ...prev, routines: updatedRoutines, dailyLogs: logs }
      })
    },
    [cycleState]
  )

  const toggleRoutineExpanded = useCallback((blockId: string) => {
    setState((prev) => ({
      ...prev,
      routines: prev.routines.map((b) =>
        b.id === blockId ? { ...b, expanded: !b.expanded } : b
      ),
    }))
  }, [])

  const toggleRoutineBlock = useCallback((blockId: string) => {
    const block = state.routines.find((b) => b.id === blockId)
    if (!block) return

    if (block.tasks.length === 0) {
      // If no tasks, cycle state
      toggleRoutineBlockState(blockId)
    } else {
      // If has tasks, toggle expanded
      toggleRoutineExpanded(blockId)
    }
  }, [state.routines, toggleRoutineBlockState, toggleRoutineExpanded])

  const reorderRoutineTasks = useCallback((blockId: string, taskIds: string[]) => {
    setState((prev) => ({
      ...prev,
      routines: prev.routines.map((b) =>
        b.id === blockId
          ? {
              ...b,
              tasks: taskIds.map((id, index) => {
                const task = b.tasks.find((t) => t.id === id)
                return task ? { ...task, order: index } : task
              }).filter((t): t is RoutineTask => t !== undefined),
            }
          : b
      ),
    }))
  }, [])

  const addWish = useCallback((wish: Omit<WishItem, 'id' | 'createdAt'>) => {
    setState((prev) => ({
      ...prev,
      wishes: [...prev.wishes, { ...wish, id: uid(), createdAt: new Date().toISOString() }],
    }))
  }, [])

  const updateWish = useCallback((id: string, patch: Partial<WishItem>) => {
    setState((prev) => ({
      ...prev,
      wishes: prev.wishes.map((w) => (w.id === id ? { ...w, ...patch } : w)),
    }))
  }, [])

  const removeWish = useCallback((id: string) => {
    setState((prev) => ({ ...prev, wishes: prev.wishes.filter((w) => w.id !== id) }))
  }, [])

  const getRoutineTaskState = useCallback(
    (taskId: string): CompletionState => {
      const log = state.dailyLogs.find((l) => l.date === todayKey())
      return log?.routineTaskStates[taskId] ?? 'neutral'
    },
    [state.dailyLogs]
  )

  const getRoutineBlockState = useCallback(
    (blockId: string): CompletionState => {
      const log = state.dailyLogs.find((l) => l.date === todayKey())
      return log?.routineBlockStates[blockId] ?? 'neutral'
    },
    [state.dailyLogs]
  )

  const isRoutineTaskDone = useCallback(
    (taskId: string) => {
      return getRoutineTaskState(taskId) === 'completed'
    },
    [getRoutineTaskState]
  )

  const isGoalStepDoneToday = useCallback(
    (stepId: string) => {
      const key = todayKey()
      return state.goals.some((g) =>
        g.steps.some((s) => s.id === stepId && s.completedDates.includes(key))
      )
    },
    [state.goals]
  )

  const value = useMemo(
    () => ({
      state,
      updateSettings,
      addGoal,
      updateGoal,
      removeGoal,
      addGoalStep,
      toggleGoalStep,
      addRoutineBlock,
      updateRoutineBlock,
      removeRoutineBlock,
      duplicateRoutineBlock,
      addBlockFromTemplate,
      addRoutineTask,
      removeRoutineTask,
      toggleRoutineTask,
      toggleRoutineBlock,
      toggleRoutineBlockState,
      toggleRoutineTaskState,
      toggleRoutineExpanded,
      reorderRoutineTasks,
      addWish,
      updateWish,
      removeWish,
      getRoutineTaskState,
      getRoutineBlockState,
      isRoutineTaskDone,
      isGoalStepDoneToday,
    }),
    [
      state,
      updateSettings,
      addGoal,
      updateGoal,
      removeGoal,
      addGoalStep,
      toggleGoalStep,
      addRoutineBlock,
      updateRoutineBlock,
      removeRoutineBlock,
      duplicateRoutineBlock,
      addBlockFromTemplate,
      addRoutineTask,
      removeRoutineTask,
      toggleRoutineTask,
      toggleRoutineBlock,
      toggleRoutineBlockState,
      toggleRoutineTaskState,
      toggleRoutineExpanded,
      reorderRoutineTasks,
      addWish,
      updateWish,
      removeWish,
      getRoutineTaskState,
      getRoutineBlockState,
      isRoutineTaskDone,
      isGoalStepDoneToday,
    ]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
