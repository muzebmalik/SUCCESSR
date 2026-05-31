import { Check, Plus, Target, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { EmptyState, PageHeader, Tip } from '../components/layout'
import {
  Badge,
  Button,
  Card,
  Field,
  IconButton,
  Input,
  Modal,
  ProgressBar,
  Select,
  Textarea,
} from '../components/ui'
import { useApp } from '../store/AppContext'
import type { GoalCadence } from '../types'
import { getGoalProgress } from '../utils/stats'

const COLORS = ['#6366F1', '#0D9488', '#E07A5F', '#D97706', '#7C3AED']

export function Goals() {
  const { state, addGoal, removeGoal, addGoalStep, toggleGoalStep, isGoalStepDoneToday } = useApp()
  const [showGoalModal, setShowGoalModal] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [stepModalGoalId, setStepModalGoalId] = useState<string | null>(null)
  const [stepTitle, setStepTitle] = useState('')
  const [stepCadence, setStepCadence] = useState<GoalCadence>('daily')

  const handleAddGoal = () => {
    if (!title.trim()) return
    addGoal({
      title: title.trim(),
      description: description.trim(),
      color: COLORS[state.goals.length % COLORS.length],
      steps: [],
    })
    setTitle('')
    setDescription('')
    setShowGoalModal(false)
  }

  const handleAddStep = () => {
    if (!stepModalGoalId || !stepTitle.trim()) return
    addGoalStep(stepModalGoalId, { title: stepTitle.trim(), cadence: stepCadence })
    setStepTitle('')
    setStepModalGoalId(null)
  }

  return (
    <div className="view">
      <PageHeader
        eyebrow="Big picture"
        title="Goals"
        description="Name what matters, then break it into tiny daily or weekly steps you can actually finish."
        action={
          <Button onClick={() => setShowGoalModal(true)}>
            <Plus size={18} /> New goal
          </Button>
        }
      />

      <Tip>Daily steps build habits. Weekly steps handle bigger moves without overwhelming your day.</Tip>

      {state.goals.length === 0 ? (
        <Card variant="outline">
          <EmptyState
            icon={Target}
            title="What are you working toward?"
            hint="One clear goal with 2–4 small steps is more powerful than a long list."
            actionLabel="Add your first goal"
            onAction={() => setShowGoalModal(true)}
          />
        </Card>
      ) : (
        <div className="card-grid">
          {state.goals.map((goal) => {
            const progress = getGoalProgress(goal)
            return (
              <Card key={goal.id} variant="elevated" className="goal-block">
                <div className="goal-block__stripe" style={{ background: goal.color }} />
                <div className="goal-block__head">
                  <div>
                    <h3>{goal.title}</h3>
                    {goal.description && <p className="goal-block__desc">{goal.description}</p>}
                  </div>
                  <IconButton label={`Delete ${goal.title}`} variant="danger" onClick={() => removeGoal(goal.id)}>
                    <Trash2 size={16} />
                  </IconButton>
                </div>

                <div className="goal-block__progress">
                  <div className="goal-block__progress-labels">
                    <span>Today&apos;s progress</span>
                    <strong>{progress}%</strong>
                  </div>
                  <ProgressBar percent={progress} color={goal.color} />
                </div>

                <ul className="checklist">
                  {goal.steps.map((step) => {
                    const done = isGoalStepDoneToday(step.id)
                    return (
                      <li
                        key={step.id}
                        className={`checklist__item ${done ? 'checklist__item--done' : ''}`}
                      >
                        <button
                          className={`checkbox ${done ? 'checkbox--on' : ''}`}
                          onClick={() => toggleGoalStep(goal.id, step.id)}
                          type="button"
                          aria-pressed={done}
                        >
                          {done && <Check size={14} strokeWidth={3} />}
                        </button>
                        <span className="checklist__label">{step.title}</span>
                        <Badge tone={step.cadence === 'daily' ? 'accent' : 'warm'}>
                          {step.cadence}
                        </Badge>
                      </li>
                    )
                  })}
                </ul>

                <Button variant="soft" size="sm" onClick={() => setStepModalGoalId(goal.id)}>
                  <Plus size={16} /> Add step
                </Button>
              </Card>
            )
          })}
        </div>
      )}

      <Modal
        open={showGoalModal}
        onClose={() => setShowGoalModal(false)}
        title="New goal"
        subtitle="Think outcome, not task list."
      >
        <Field label="Goal title">
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Build a healthier rhythm"
            autoFocus
          />
        </Field>
        <Field label="Why it matters to you" hint="This keeps you motivated on hard days">
          <Textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="I want more energy to show up for the people I love..."
            rows={3}
          />
        </Field>
        <Button onClick={handleAddGoal} size="lg" className="modal__submit">
          Save goal
        </Button>
      </Modal>

      <Modal
        open={!!stepModalGoalId}
        onClose={() => setStepModalGoalId(null)}
        title="Add step"
        subtitle="Make it small enough to do even on a busy day."
      >
        <Field label="Step">
          <Input
            value={stepTitle}
            onChange={(e) => setStepTitle(e.target.value)}
            placeholder="10-minute morning stretch"
          />
        </Field>
        <Field label="How often?">
          <Select value={stepCadence} onChange={(e) => setStepCadence(e.target.value as GoalCadence)}>
            <option value="daily">Every day</option>
            <option value="weekly">Once a week</option>
          </Select>
        </Field>
        <Button onClick={handleAddStep} size="lg" className="modal__submit">
          Add step
        </Button>
      </Modal>
    </div>
  )
}
