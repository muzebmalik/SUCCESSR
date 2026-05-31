import { AnimatePresence, motion } from 'framer-motion'
import { Compass, RefreshCw, Zap } from 'lucide-react'
import { useCallback, useState } from 'react'
import { PageHeader, Tip } from '../components/layout'
import { Badge, Button, Card } from '../components/ui'
import {
  CATEGORY_LABELS,
  GUIDANCE_OPTIONS,
  type GuidanceCategory,
  type GuidanceOption,
} from '../data/guidance'

const CATEGORIES: GuidanceCategory[] = ['focus', 'creative', 'selfcare', 'growth', 'social']

function pickSuggestion(filter?: GuidanceCategory): GuidanceOption {
  let pool = [...GUIDANCE_OPTIONS]
  if (filter) pool = pool.filter((o) => o.category === filter)
  return pool[Math.floor(Math.random() * pool.length)]
}

export function Guidance() {
  const [suggestion, setSuggestion] = useState<GuidanceOption | null>(null)
  const [filter, setFilter] = useState<GuidanceCategory | 'all'>('all')
  const [spinning, setSpinning] = useState(false)

  const refresh = useCallback(() => {
    setSpinning(true)
    window.setTimeout(() => {
      setSuggestion(pickSuggestion(filter === 'all' ? undefined : filter))
      setSpinning(false)
    }, 380)
  }, [filter])

  return (
    <div className="view guidance-view">
      <PageHeader
        eyebrow="When you feel stuck"
        title="Guide me"
        description="Bored, restless, or unsure what to do next? Get a kind, productive suggestion — no guilt, just direction."
      />

      <Card variant="elevated" className="guide-cta" padding="lg">
        <div className="guide-cta__icon">
          <Compass size={32} strokeWidth={1.5} />
        </div>
        <h2>What kind of moment are you in?</h2>
        <p>Pick a mood, then we&apos;ll suggest something meaningful you can start right now.</p>

        <div className="chip-row">
          <button
            className={`chip ${filter === 'all' ? 'chip--on' : ''}`}
            onClick={() => setFilter('all')}
            type="button"
          >
            Surprise me
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              className={`chip ${filter === c ? 'chip--on' : ''}`}
              onClick={() => setFilter(c)}
              type="button"
            >
              {CATEGORY_LABELS[c]}
            </button>
          ))}
        </div>

        <Button size="lg" onClick={refresh} className="guide-cta__btn">
          <RefreshCw size={20} className={spinning ? 'spin' : ''} />
          Suggest something good
        </Button>
      </Card>

      <AnimatePresence mode="wait">
        {suggestion && (
          <motion.div
            key={suggestion.id + filter}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <Card variant="elevated" className="suggestion" padding="lg">
              <div className="suggestion__tags">
                <Badge tone="accent">{CATEGORY_LABELS[suggestion.category]}</Badge>
                <span className="suggestion__time">{suggestion.duration}</span>
                <Badge tone="neutral">
                  <Zap size={12} /> {suggestion.energy} energy
                </Badge>
              </div>
              <h3 className="suggestion__title">{suggestion.title}</h3>
              <p className="suggestion__body">{suggestion.description}</p>
              <div className="suggestion__actions">
                <Button variant="secondary" onClick={refresh}>
                  Try another
                </Button>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="panel">
        <h2 className="panel__title">Browse ideas</h2>
        <div className="idea-grid">
          {GUIDANCE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              className="idea-tile"
              type="button"
              onClick={() => setSuggestion(opt)}
            >
              <span className="idea-tile__cat">{CATEGORY_LABELS[opt.category]}</span>
              <strong>{opt.title}</strong>
              <span>{opt.duration}</span>
            </button>
          ))}
        </div>
      </section>

      {!suggestion && (
        <Tip>Stuck between tasks? Even 5 minutes of intentional action can reset your whole afternoon.</Tip>
      )}
    </div>
  )
}
