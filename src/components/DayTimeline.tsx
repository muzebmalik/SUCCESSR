import { AnimatePresence, motion } from 'framer-motion'
import {
  Check,
  ChevronDown,
  ChevronRight,
  Layers,
  Plus,
  Trash2,
  XCircle,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { BLOCK_TEMPLATES } from '../data/blockTemplates'
import { CATEGORY_COLORS } from '../data/dayPlanDefaults'
import { EmptyState, Tip } from './layout'
import {
  Badge,
  Button,
  Card,
  Field,
  IconButton,
  Input,
  Modal,
  Select,
} from './ui'
import { useApp } from '../store/AppContext'
import { dayOfWeek } from '../utils/dates'
import type { CompletionState, RoutineCategory } from '../types'
import {
  formatDuration,
  formatTimeRange12h,
  sortBlocksForTimeline,
} from '../utils/timeline'

const CATEGORIES: { value: RoutineCategory; label: string }[] = [
  { value: 'sleep', label: 'Sleep' },
  { value: 'wake', label: 'Wake-up' },
  { value: 'fitness', label: 'Fitness' },
  { value: 'recovery', label: 'Recovery' },
  { value: 'deepwork', label: 'Deep work' },
  { value: 'business', label: 'Business' },
  { value: 'meal', label: 'Meal' },
  { value: 'learning', label: 'Learning' },
  { value: 'refresh', label: 'Refresh' },
  { value: 'skills', label: 'Skills' },
  { value: 'family', label: 'Family' },
  { value: 'shutdown', label: 'Shutdown' },
  { value: 'custom', label: 'Custom' },
]

// Helper to get state color
function getStateColor(state: CompletionState): string {
  switch (state) {
    case 'completed':
      return '#10b981' // green
    case 'missed':
      return '#ef4444' // red
    case 'neutral':
    default:
      return 'transparent'
  }
}

// Helper to get state icon
function getStateIcon(state: CompletionState) {
  switch (state) {
    case 'completed':
      return <Check size={16} strokeWidth={3} />
    case 'missed':
      return <XCircle size={16} strokeWidth={2} />
    case 'neutral':
    default:
      return null
  }
}

// Helper to calculate block progress based on task states
function getBlockProgressFromTasks(block: any, getTaskState: (id: string) => CompletionState): number {
  if (block.tasks.length === 0) return 0
  const completed = block.tasks.filter((t: any) => getTaskState(t.id) === 'completed').length
  return Math.round((completed / block.tasks.length) * 100)
}

// Helper to calculate duration in minutes
function getDurationMinutes(startTime: string, endTime: string): number {
  const [startH, startM] = startTime.split(':').map(Number)
  const [endH, endM] = endTime.split(':').map(Number)
  return (endH * 60 + endM) - (startH * 60 + startM)
}

export function DayTimeline() {
  const {
    state,
    addRoutineBlock,
    addBlockFromTemplate,
    addRoutineTask,
    removeRoutineTask,
    removeRoutineBlock,
    toggleRoutineTaskState,
    toggleRoutineExpanded,
    toggleRoutineBlockState,
    getRoutineTaskState,
    getRoutineBlockState,
  } = useApp()

  const [showNewBlock, setShowNewBlock] = useState(false)
  const [showTemplates, setShowTemplates] = useState(false)
  const [newBlock, setNewBlock] = useState({
    name: '',
    category: 'custom' as RoutineCategory,
    startTime: '09:00',
    endTime: '10:00',
    goalId: '',
  })
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [newTaskGoalId, setNewTaskGoalId] = useState('')

  const dow = dayOfWeek()
  const todayBlocks = useMemo(
    () => sortBlocksForTimeline(state.routines.filter((b) => b.activeDays.includes(dow))),
    [state.routines, dow]
  )

  const handleCreateBlock = () => {
    if (!newBlock.name.trim()) return
    addRoutineBlock({
      name: newBlock.name.trim(),
      category: newBlock.category,
      color: CATEGORY_COLORS[newBlock.category],
      icon: 'layers',
      startTime: newBlock.startTime,
      endTime: newBlock.endTime,
      goalId: newBlock.goalId || undefined,
      activeDays: [0, 1, 2, 3, 4, 5, 6],
      tasks: [],
      state: 'neutral',
      expanded: false,
    })
    setShowNewBlock(false)
    setNewBlock({ name: '', category: 'custom', startTime: '09:00', endTime: '10:00', goalId: '' })
  }

  const handleAddTask = (blockId: string) => {
    const targetBlock = todayBlocks.find((b) => b.id === blockId)
    if (!targetBlock || !newTaskTitle.trim()) return
    addRoutineTask(targetBlock.id, {
      title: newTaskTitle.trim(),
      goalId: newTaskGoalId || targetBlock.goalId,
      state: 'neutral',
    })
    setNewTaskTitle('')
    setNewTaskGoalId('')
  }

  const handleBlockClick = (block: any) => {
    if (block.tasks.length === 0) {
      // No tasks: toggle expanded to show add task UI
      toggleRoutineExpanded(block.id)
    } else {
      // Has tasks: toggle expanded
      toggleRoutineExpanded(block.id)
    }
  }

  const handleBlockStateToggle = (blockId: string) => {
    // Use the context function to cycle the block state
    toggleRoutineBlockState(blockId)
  }

  return (
    <div className="routine-timeline">
      <div className="routine-timeline__toolbar">
        <div>
          <h2 className="routine-timeline__title">Your Daily Flow</h2>
          <p className="routine-timeline__subtitle">
            One life routine · {todayBlocks.length} time blocks
          </p>
        </div>
        <div className="routine-timeline__toolbar-actions">
          <Button variant="secondary" size="sm" onClick={() => setShowTemplates(true)}>
            <Layers size={16} /> Templates
          </Button>
          <Button size="sm" onClick={() => setShowNewBlock(true)}>
            <Plus size={16} /> Add block
          </Button>
        </div>
      </div>

      <Tip>
        Click routines to mark them complete/missed. Routines with tasks expand to show individual actions.
      </Tip>

      {todayBlocks.length === 0 ? (
        <Card variant="outline">
          <EmptyState
            icon={Layers}
            title="Your day timeline is empty"
            hint="Add time blocks from templates or create your own full-day structure."
            actionLabel="Add first block"
            onAction={() => setShowNewBlock(true)}
          />
        </Card>
      ) : (
        <div className="routine-timeline__list">
          {todayBlocks.map((block) => {
            const blockState = getRoutineBlockState(block.id)
            const goal = state.goals.find((g) => g.id === block.goalId)
            const progress = getBlockProgressFromTasks(block, getRoutineTaskState)
            const durationMinutes = getDurationMinutes(block.startTime, block.endTime)

            return (
              <div key={block.id} className="routine-block-item">
                <motion.button
                  type="button"
                  className={`routine-block routine-block--${blockState}`}
                  style={{
                    ['--block-color' as string]: block.color,
                    ['--state-color' as string]: getStateColor(blockState),
                  }}
                  onClick={() => handleBlockClick(block)}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.15 }}
                >
                  <div className="routine-block__inner">
                    <div className="routine-block__header">
                      <span className="routine-block__time">
                        {formatTimeRange12h(block.startTime, block.endTime)}
                      </span>
                      <span className="routine-block__duration">
                        {formatDuration(durationMinutes)}
                      </span>
                      <IconButton
                        label="Delete block"
                        variant="danger"
                        className="routine-block__delete-btn"
                        onClick={(e) => {
                          e.stopPropagation()
                          removeRoutineBlock(block.id)
                        }}
                      >
                        <Trash2 size={14} />
                      </IconButton>
                    </div>
                    <div className="routine-block__content">
                      <h3 className="routine-block__name">{block.name}</h3>
                      {goal && <span className="routine-block__goal">{goal.title}</span>}
                    </div>
                    <div className="routine-block__status">
                      {getStateIcon(blockState)}
                      {block.tasks.length > 0 && (
                        <span className="routine-block__progress">{progress}%</span>
                      )}
                    </div>
                    <div className="routine-block__expand-icon">
                      {block.expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                    </div>
                  </div>
                </motion.button>

                <AnimatePresence>
                  {block.expanded && (
                    <motion.div
                      className="routine-block__tasks"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                    >
                      {block.tasks.length === 0 && (
                        <div className="routine-block__no-tasks">
                          <button
                            className="routine-block__complete-btn"
                            onClick={() => handleBlockStateToggle(block.id)}
                            type="button"
                          >
                            {getStateIcon(blockState)}
                            <span>Complete</span>
                          </button>
                          <p className="routine-block__no-tasks-text">No tasks yet. Add your first task below.</p>
                        </div>
                      )}
                      {block.tasks
                        .sort((a, b) => a.order - b.order)
                        .map((task) => {
                          const taskState = getRoutineTaskState(task.id)
                          const taskGoal = state.goals.find((g) => g.id === task.goalId)
                          return (
                            <motion.div
                              key={task.id}
                              className={`routine-task routine-task--${taskState}`}
                              style={{
                                ['--task-state-color' as string]: getStateColor(taskState),
                              }}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.15 }}
                            >
                              <button
                                className="routine-task__checkbox"
                                onClick={() => toggleRoutineTaskState(block.id, task.id)}
                                type="button"
                              >
                                {getStateIcon(taskState)}
                              </button>
                              <span className="routine-task__title">{task.title}</span>
                              {taskGoal && <Badge tone="accent">{taskGoal.title}</Badge>}
                              <IconButton
                                label="Remove task"
                                variant="danger"
                                onClick={() => removeRoutineTask(block.id, task.id)}
                              >
                                <Trash2 size={14} />
                              </IconButton>
                            </motion.div>
                          )
                        })}
                      <div className="routine-block__add-task">
                        <Input
                          value={newTaskTitle}
                          onChange={(e) => setNewTaskTitle(e.target.value)}
                          placeholder="Add a task..."
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault()
                              handleAddTask(block.id)
                            }
                          }}
                        />
                        <Button
                          variant="soft"
                          size="sm"
                          onClick={() => handleAddTask(block.id)}
                        >
                          <Plus size={16} />
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      )}

      <Modal open={showNewBlock} onClose={() => setShowNewBlock(false)} title="New time block">
        <Field label="Block name">
          <Input
            value={newBlock.name}
            onChange={(e) => setNewBlock((p) => ({ ...p, name: e.target.value }))}
            placeholder="e.g. Deep Work Routine"
          />
        </Field>
        <Field label="Category">
          <Select
            value={newBlock.category}
            onChange={(e) =>
              setNewBlock((p) => ({
                ...p,
                category: e.target.value as RoutineCategory,
              }))
            }
          >
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </Select>
        </Field>
        <div className="field-row">
          <Field label="Start" hint="24-hour format (e.g., 09:00)">
            <Input
              type="time"
              step="60"
              value={newBlock.startTime}
              onChange={(e) => setNewBlock((p) => ({ ...p, startTime: e.target.value }))}
            />
          </Field>
          <Field label="End" hint="24-hour format (e.g., 10:00)">
            <Input
              type="time"
              step="60"
              value={newBlock.endTime}
              onChange={(e) => setNewBlock((p) => ({ ...p, endTime: e.target.value }))}
            />
          </Field>
        </div>
        <Field label="Link to goal">
          <Select
            value={newBlock.goalId}
            onChange={(e) => setNewBlock((p) => ({ ...p, goalId: e.target.value }))}
          >
            <option value="">None</option>
            {state.goals.map((g) => (
              <option key={g.id} value={g.id}>
                {g.title}
              </option>
            ))}
          </Select>
        </Field>
        <Button onClick={handleCreateBlock} size="lg" className="modal__submit">
          Add to timeline
        </Button>
      </Modal>

      <Modal
        open={showTemplates}
        onClose={() => setShowTemplates(false)}
        title="Routine templates"
        subtitle="Duplicate a proven block into your day."
      >
        <div className="template-list">
          {BLOCK_TEMPLATES.map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              className="template-card"
              onClick={() => {
                addBlockFromTemplate(tpl.id, state.goals[0]?.id)
                setShowTemplates(false)
              }}
            >
              <strong>{tpl.name}</strong>
              <span>
                {formatTimeRange12h(tpl.startTime, tpl.endTime)} · {tpl.defaultTasks.length} tasks
              </span>
            </button>
          ))}
        </div>
      </Modal>
    </div>
  )
}
