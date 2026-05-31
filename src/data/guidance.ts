export type GuidanceCategory = 'focus' | 'creative' | 'selfcare' | 'growth' | 'social'

export interface GuidanceOption {
  id: string
  title: string
  description: string
  category: GuidanceCategory
  duration: string
  energy: 'low' | 'medium' | 'high'
}

export const GUIDANCE_OPTIONS: GuidanceOption[] = [
  { id: 'g1', title: 'Deep work sprint', description: 'Pick one important task and work on it for 25 minutes with zero distractions.', category: 'focus', duration: '25 min', energy: 'high' },
  { id: 'g2', title: 'Inbox zero', description: 'Clear emails and messages so your mind feels lighter.', category: 'focus', duration: '20 min', energy: 'medium' },
  { id: 'g3', title: 'Plan tomorrow', description: 'Sketch your top 3 priorities and one routine anchor for tomorrow.', category: 'focus', duration: '10 min', energy: 'low' },
  { id: 'g4', title: 'Free-write journal', description: 'Write whatever comes to mind for 10 minutes — no editing.', category: 'creative', duration: '10 min', energy: 'low' },
  { id: 'g5', title: 'Sketch or doodle', description: 'Draw something — a mood, a place, an idea. Process without words.', category: 'creative', duration: '15 min', energy: 'low' },
  { id: 'g6', title: 'Learn something new', description: 'Watch a 15-minute tutorial on a topic that excites you.', category: 'creative', duration: '15 min', energy: 'medium' },
  { id: 'g7', title: 'Mindful walk', description: 'Walk outside for 15 minutes. Notice three sounds, three colors, three sensations.', category: 'selfcare', duration: '15 min', energy: 'low' },
  { id: 'g8', title: 'Stretch & breathe', description: '5 minutes of gentle stretching, then 5 minutes of slow breathing.', category: 'selfcare', duration: '10 min', energy: 'low' },
  { id: 'g9', title: 'Digital detox break', description: 'Put your phone away and do one offline activity you enjoy.', category: 'selfcare', duration: '30 min', energy: 'low' },
  { id: 'g10', title: 'Read 10 pages', description: 'Open a book you have been meaning to finish and read just 10 pages.', category: 'growth', duration: '20 min', energy: 'medium' },
  { id: 'g11', title: 'Review a goal', description: 'Pick one goal, check progress, and add or adjust one small step.', category: 'growth', duration: '15 min', energy: 'medium' },
  { id: 'g12', title: 'Skill micro-practice', description: 'Practice one skill for 20 minutes — language, instrument, coding, anything.', category: 'growth', duration: '20 min', energy: 'high' },
  { id: 'g13', title: 'Reach out', description: 'Send a thoughtful message to someone you have not talked to in a while.', category: 'social', duration: '10 min', energy: 'low' },
  { id: 'g14', title: 'Gratitude list', description: 'Write five specific things you are grateful for today.', category: 'selfcare', duration: '5 min', energy: 'low' },
  { id: 'g15', title: 'Organize one space', description: 'Tidy one drawer, desk corner, or digital folder. Small win, big clarity.', category: 'focus', duration: '15 min', energy: 'medium' },
  { id: 'g16', title: 'Wish list moment', description: 'Add or refine one dream on your wish list and one tiny step toward it.', category: 'growth', duration: '10 min', energy: 'low' },
]

export const CATEGORY_LABELS: Record<GuidanceCategory, string> = {
  focus: 'Focus',
  creative: 'Creative',
  selfcare: 'Self-care',
  growth: 'Growth',
  social: 'Connection',
}
