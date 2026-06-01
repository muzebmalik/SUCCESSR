import type { RoutineBlock } from '../types'
import { CATEGORY_COLORS } from './dayPlanDefaults'

export interface BlockTemplate {
  id: string
  name: string
  category: RoutineBlock['category']
  startTime: string
  endTime: string
  defaultTasks: string[]
}

export const BLOCK_TEMPLATES: BlockTemplate[] = [
  {
    id: 'tpl-fitness',
    name: 'Fitness Routine',
    category: 'fitness',
    startTime: '06:00',
    endTime: '07:30',
    defaultTasks: ['Warm-up', 'Main workout', 'Stretching', 'Hydration'],
  },
  {
    id: 'tpl-deepwork',
    name: 'Deep Work Routine',
    category: 'deepwork',
    startTime: '08:00',
    endTime: '11:00',
    defaultTasks: ['Clear desk', 'Focus sprint', 'Review output'],
  },
  {
    id: 'tpl-learning',
    name: 'Learning Routine',
    category: 'learning',
    startTime: '14:00',
    endTime: '16:00',
    defaultTasks: ['Study', 'Practice', 'Summarize'],
  },
  {
    id: 'tpl-shutdown',
    name: 'Night Shutdown',
    category: 'shutdown',
    startTime: '21:00',
    endTime: '22:30',
    defaultTasks: ['Review day', 'Plan tomorrow', 'Wind down'],
  },
]

export function templateToBlock(
  template: BlockTemplate,
  goalId?: string
): Omit<RoutineBlock, 'id'> {
  return {
    name: template.name,
    category: template.category,
    color: CATEGORY_COLORS[template.category],
    icon: 'layers',
    startTime: template.startTime,
    endTime: template.endTime,
    goalId,
    activeDays: [0, 1, 2, 3, 4, 5, 6],
    state: 'neutral' as const,
    expanded: false,
    tasks: template.defaultTasks.map((title, order) => ({
      id: crypto.randomUUID(),
      title,
      goalId,
      order,
      state: 'neutral' as const,
    })),
  }
}
