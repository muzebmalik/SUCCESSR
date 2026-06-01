import type { RoutineBlock } from '../types'

const DAYS = [0, 1, 2, 3, 4, 5, 6]

function block(
  id: string,
  name: string,
  category: RoutineBlock['category'],
  color: string,
  icon: string,
  startTime: string,
  endTime: string,
  goalId: string,
  tasks: { id: string; title: string; goalId?: string }[]
): RoutineBlock {
  return {
    id,
    name,
    category,
    color,
    icon,
    startTime,
    endTime,
    goalId,
    activeDays: DAYS,
    state: 'neutral' as const,
    expanded: false,
    tasks: tasks.map((t, i) => ({ ...t, order: i, goalId: t.goalId ?? goalId, state: 'neutral' as const })),
  }
}

export const DEFAULT_DAY_BLOCKS: RoutineBlock[] = [
  block('b-sleep', 'Sleep Routine', 'sleep', '#6366F1', 'moon', '22:30', '04:45', 'goal-1', [
    { id: 't-s1', title: 'Wind down — no screens' },
    { id: 't-s2', title: 'Sleep environment check' },
    { id: 't-s3', title: '7–8 hours rest' },
  ]),
  block('b-wake', 'Wake-Up Routine', 'wake', '#F59E0B', 'sunrise', '04:45', '05:15', 'goal-1', [
    { id: 't-w1', title: 'Hydrate (500ml water)' },
    { id: 't-w2', title: 'Light stretch' },
    { id: 't-w3', title: 'Set top 3 priorities' },
  ]),
  block('b-fitness', 'Fitness Routine', 'fitness', '#10B981', 'dumbbell', '05:15', '07:30', 'goal-1', [
    { id: 't-f1', title: 'Running' },
    { id: 't-f2', title: 'Workout' },
    { id: 't-f3', title: 'Stretching' },
    { id: 't-f4', title: 'Hydration' },
    { id: 't-f5', title: 'Protein shake' },
  ]),
  block('b-groom', 'Recovery & Grooming', 'recovery', '#06B6D4', 'sparkles', '07:30', '08:30', 'goal-1', [
    { id: 't-g1', title: 'Shower & groom' },
    { id: 't-g2', title: 'Healthy breakfast' },
    { id: 't-g3', title: 'Mindful breathing (5 min)' },
  ]),
  block('b-deep', 'Deep Work Routine', 'deepwork', '#8B5CF6', 'brain', '08:30', '11:00', 'goal-2', [
    { id: 't-d1', title: 'Single priority project' },
    { id: 't-d2', title: 'No notifications block' },
    { id: 't-d3', title: '90-min focus sprint' },
  ]),
  block('b-biz', 'Business Routine', 'business', '#EC4899', 'briefcase', '11:00', '13:00', 'goal-2', [
    { id: 't-b1', title: 'Client / team outreach' },
    { id: 't-b2', title: 'Revenue task' },
    { id: 't-b3', title: 'Admin & planning' },
  ]),
  block('b-lunch', 'Lunch & Recovery', 'meal', '#E07A5F', 'utensils', '13:00', '14:00', 'goal-1', [
    { id: 't-l1', title: 'Eat mindfully' },
    { id: 't-l2', title: 'Short walk' },
  ]),
  block('b-learn', 'Learning Routine', 'learning', '#0D9488', 'book', '14:00', '16:00', 'goal-2', [
    { id: 't-e1', title: 'Study session' },
    { id: 't-e2', title: 'Notes & recap' },
  ]),
  block('b-refresh', 'Refresh Routine', 'refresh', '#14B8A6', 'wind', '16:00', '17:00', 'goal-1', [
    { id: 't-r1', title: 'Break from screens' },
    { id: 't-r2', title: 'Light movement' },
  ]),
  block('b-skill', 'Skill Development', 'skills', '#7C3AED', 'zap', '17:00', '19:00', 'goal-2', [
    { id: 't-k1', title: 'Deliberate practice' },
    { id: 't-k2', title: 'Apply one new concept' },
  ]),
  block('b-family', 'Family & Relaxation', 'family', '#F472B6', 'heart', '19:00', '21:00', 'goal-1', [
    { id: 't-fa1', title: 'Quality time' },
    { id: 't-fa2', title: 'No work devices' },
  ]),
  block('b-night', 'Night Shutdown', 'shutdown', '#475569', 'moon-star', '21:00', '22:30', 'goal-1', [
    { id: 't-n1', title: 'Review wins' },
    { id: 't-n2', title: 'Plan tomorrow blocks' },
    { id: 't-n3', title: 'Gratitude (3 things)' },
  ]),
]

export const CATEGORY_COLORS: Record<RoutineBlock['category'], string> = {
  sleep: '#6366F1',
  wake: '#F59E0B',
  fitness: '#10B981',
  recovery: '#06B6D4',
  deepwork: '#8B5CF6',
  business: '#EC4899',
  meal: '#E07A5F',
  learning: '#0D9488',
  refresh: '#14B8A6',
  skills: '#7C3AED',
  family: '#F472B6',
  shutdown: '#64748B',
  custom: '#94A3B8',
}
