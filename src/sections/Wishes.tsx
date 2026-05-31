import { motion } from 'framer-motion'
import { Heart, Plus, Sparkles, Trash2 } from 'lucide-react'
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
  Select,
  Textarea,
} from '../components/ui'
import { useApp } from '../store/AppContext'
import type { WishItem } from '../types'

const LANES: { key: WishItem['priority']; title: string; desc: string }[] = [
  { key: 'dream', title: 'Big dreams', desc: 'Life-changing adventures' },
  { key: 'soon', title: 'Coming soon', desc: 'On your radar this season' },
  { key: 'someday', title: 'Someday', desc: 'Gentle possibilities' },
]

const LANE_TONE: Record<WishItem['priority'], 'accent' | 'warm' | 'neutral'> = {
  dream: 'accent',
  soon: 'warm',
  someday: 'neutral',
}

export function Wishes() {
  const { state, addWish, updateWish, removeWish } = useApp()
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [notes, setNotes] = useState('')
  const [priority, setPriority] = useState<WishItem['priority']>('dream')

  const handleAdd = () => {
    if (!title.trim()) return
    addWish({
      title: title.trim(),
      category: category.trim() || 'General',
      notes: notes.trim(),
      priority,
    })
    setTitle('')
    setCategory('')
    setNotes('')
    setPriority('dream')
    setOpen(false)
  }

  return (
    <div className="view wishes-view">
      <PageHeader
        eyebrow="Dreams & joys"
        title="Wish list"
        description="A private space for trips, skills, moments, and quiet joys — update whenever inspiration strikes."
        action={
          <Button onClick={() => setOpen(true)}>
            <Plus size={18} /> Add wish
          </Button>
        }
      />

      <Tip>There are no wrong wishes. Move items between lanes as your priorities shift.</Tip>

      {state.wishes.length === 0 ? (
        <Card variant="outline">
          <EmptyState
            icon={Heart}
            title="What makes you come alive?"
            hint="From a weekend trip to learning a song — capture it here before you forget."
            actionLabel="Add a wish"
            onAction={() => setOpen(true)}
          />
        </Card>
      ) : (
        <div className="wish-lanes">
          {LANES.map((lane) => {
            const items = state.wishes.filter((w) => w.priority === lane.key)
            return (
              <div key={lane.key} className="wish-lane">
                <div className="wish-lane__head">
                  <Sparkles size={16} />
                  <div>
                    <h3>{lane.title}</h3>
                    <p>{lane.desc}</p>
                  </div>
                  <span className="wish-lane__count">{items.length}</span>
                </div>
                <div className="wish-lane__cards">
                  {items.length === 0 ? (
                    <p className="wish-lane__empty">Nothing here yet</p>
                  ) : (
                    items.map((wish, i) => (
                      <motion.div
                        key={wish.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.04 }}
                      >
                        <Card variant="soft" className="wish-card">
                          <div className="wish-card__top">
                            <Badge tone={LANE_TONE[wish.priority]}>{wish.category}</Badge>
                            <IconButton label="Remove wish" variant="danger" onClick={() => removeWish(wish.id)}>
                              <Trash2 size={14} />
                            </IconButton>
                          </div>
                          <h4>{wish.title}</h4>
                          {wish.notes && <p className="wish-card__notes">{wish.notes}</p>}
                          <Field label="Move to">
                            <Select
                              value={wish.priority}
                              onChange={(e) =>
                                updateWish(wish.id, { priority: e.target.value as WishItem['priority'] })
                              }
                            >
                              <option value="dream">Big dreams</option>
                              <option value="soon">Coming soon</option>
                              <option value="someday">Someday</option>
                            </Select>
                          </Field>
                        </Card>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="New wish" subtitle="Capture it while it's vivid.">
        <Field label="Your wish">
          <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Visit Japan in spring" />
        </Field>
        <Field label="Category">
          <Input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Travel, Creative, Health..." />
        </Field>
        <Field label="Notes" hint="Sensory details, first steps, why it excites you">
          <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} placeholder="Kyoto temples, street food..." />
        </Field>
        <Field label="Lane">
          <Select value={priority} onChange={(e) => setPriority(e.target.value as WishItem['priority'])}>
            <option value="dream">Big dream</option>
            <option value="soon">Coming soon</option>
            <option value="someday">Someday</option>
          </Select>
        </Field>
        <Button onClick={handleAdd} size="lg" className="modal__submit">
          Save wish
        </Button>
      </Modal>
    </div>
  )
}
