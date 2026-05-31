import type { RoutineBlock } from '../types'

export const PIXELS_PER_MINUTE = 1.15
export const TIMELINE_MINUTES = 24 * 60
export const TIMELINE_HEIGHT = TIMELINE_MINUTES * PIXELS_PER_MINUTE

export function parseTimeToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number)
  return h * 60 + (m || 0)
}

export function formatMinutesTo12h(totalMinutes: number): string {
  const normalized = ((totalMinutes % (24 * 60)) + 24 * 60) % (24 * 60)
  const h24 = Math.floor(normalized / 60)
  const m = normalized % 60
  const period = h24 >= 12 ? 'PM' : 'AM'
  const h12 = h24 % 12 || 12
  return `${h12}:${m.toString().padStart(2, '0')} ${period}`
}

export function formatTimeRange12h(startTime: string, endTime: string): string {
  return `${formatMinutesTo12h(parseTimeToMinutes(startTime))} – ${formatMinutesTo12h(parseTimeToMinutes(endTime))}`
}

export function blockDurationMinutes(startTime: string, endTime: string): number {
  const start = parseTimeToMinutes(startTime)
  const end = parseTimeToMinutes(endTime)
  if (end <= start) return 24 * 60 - start + end
  return end - start
}

export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (h === 0) return `${m}m`
  if (m === 0) return `${h}h`
  return `${h}h ${m}m`
}

export interface TimelineLayout {
  top: number
  height: number
  durationMinutes: number
}

export function getBlockLayout(block: RoutineBlock): TimelineLayout {
  const durationMinutes = blockDurationMinutes(block.startTime, block.endTime)
  const top = parseTimeToMinutes(block.startTime) * PIXELS_PER_MINUTE
  const height = Math.max(durationMinutes * PIXELS_PER_MINUTE, 52)
  return { top, height, durationMinutes }
}

export function getHourLabels(stepHours = 2): { label: string; top: number }[] {
  const labels: { label: string; top: number }[] = []
  for (let h = 0; h < 24; h += stepHours) {
    labels.push({
      label: formatMinutesTo12h(h * 60),
      top: h * 60 * PIXELS_PER_MINUTE,
    })
  }
  return labels
}

export function getNowIndicatorTop(): number {
  const now = new Date()
  const minutes = now.getHours() * 60 + now.getMinutes()
  return minutes * PIXELS_PER_MINUTE
}

export function sortBlocksForTimeline(blocks: RoutineBlock[]): RoutineBlock[] {
  return [...blocks].sort((a, b) => {
    const sa = parseTimeToMinutes(a.startTime)
    const sb = parseTimeToMinutes(b.startTime)
    const aOvernight = parseTimeToMinutes(a.endTime) <= sa
    const bOvernight = parseTimeToMinutes(b.endTime) <= sb
    if (aOvernight && !bOvernight) return -1
    if (!aOvernight && bOvernight) return 1
    return sa - sb
  })
}

export function getBlockProgress(
  block: RoutineBlock,
  isDone: (taskId: string) => boolean
): number {
  if (block.tasks.length === 0) return 0
  const done = block.tasks.filter((t) => isDone(t.id)).length
  return Math.round((done / block.tasks.length) * 100)
}
