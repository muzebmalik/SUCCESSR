import { Moon, Palette, Sun, User } from 'lucide-react'
import type { CSSProperties } from 'react'
import { PageHeader } from '../components/layout'
import { Card, Field, Input, Textarea } from '../components/ui'
import { useApp } from '../store/AppContext'
import type { AccentTheme, ColorMode } from '../types'

const ACCENTS: { id: AccentTheme; label: string; color: string }[] = [
  { id: 'violet', label: 'Indigo', color: '#6366F1' },
  { id: 'cyan', label: 'Teal', color: '#0D9488' },
  { id: 'rose', label: 'Coral', color: '#E07A5F' },
  { id: 'amber', label: 'Amber', color: '#D97706' },
  { id: 'emerald', label: 'Sage', color: '#059669' },
]

export function Settings() {
  const { state, updateSettings } = useApp()
  const mode = state.settings.colorMode ?? 'light'

  return (
    <div className="view settings-view">
      <PageHeader
        eyebrow="Make it yours"
        title="Profile"
        description="Your name, intention, colors, and appearance — everything saves automatically on this device."
      />

      <div className="settings-layout">
        <Card variant="elevated" className="settings-block">
          <div className="settings-block__icon settings-block__icon--user">
            <User size={20} />
          </div>
          <h3>About you</h3>
          <Field label="Display name" hint="Shown on your home screen">
            <Input
              value={state.settings.displayName}
              onChange={(e) => updateSettings({ displayName: e.target.value })}
              placeholder="Your name"
            />
          </Field>
          <Field
            label="Daily intention"
            hint="One sentence that grounds you — shown each morning"
          >
            <Textarea
              value={state.settings.morningIntent ?? ''}
              onChange={(e) => updateSettings({ morningIntent: e.target.value })}
              rows={2}
              placeholder="I show up with calm focus, one step at a time."
            />
          </Field>
        </Card>

        <Card variant="elevated" className="settings-block">
          <div className="settings-block__icon settings-block__icon--palette">
            <Palette size={20} />
          </div>
          <h3>Accent color</h3>
          <p className="settings-block__lead">Choose a tone that feels like you.</p>
          <div className="swatch-grid">
            {ACCENTS.map((a) => (
              <button
                key={a.id}
                className={`swatch ${state.settings.accent === a.id ? 'swatch--on' : ''}`}
                style={{ '--swatch': a.color } as CSSProperties}
                onClick={() => updateSettings({ accent: a.id })}
                type="button"
              >
                <span className="swatch__dot" />
                {a.label}
              </button>
            ))}
          </div>
        </Card>

        <Card variant="elevated" className="settings-block">
          <div className="settings-block__icon settings-block__icon--theme">
            {mode === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
          </div>
          <h3>Appearance</h3>
          <p className="settings-block__lead">Light is easier on the eyes by day; dark for evenings.</p>
          <div className="mode-toggle">
            {(['light', 'dark'] as ColorMode[]).map((m) => (
              <button
                key={m}
                className={`mode-toggle__btn ${mode === m ? 'mode-toggle__btn--on' : ''}`}
                onClick={() => updateSettings({ colorMode: m })}
                type="button"
              >
                {m === 'light' ? <Sun size={18} /> : <Moon size={18} />}
                {m === 'light' ? 'Light' : 'Dark'}
              </button>
            ))}
          </div>
        </Card>

        <Card variant="soft" className="settings-block settings-block--wide">
          <h3>Built to grow with you</h3>
          <p className="settings-block__lead">
            SUCCESSR keeps routines, goals, wishes, and guidance in one calm place. Your data never
            leaves this browser unless you export it yourself.
          </p>
          <ul className="feature-list">
            <li>Routines linked to goals</li>
            <li>Daily & weekly goal steps</li>
            <li>Wish list with flexible lanes</li>
            <li>16+ guided activities when you feel lost</li>
            <li>Streaks & weekly progress charts</li>
          </ul>
        </Card>
      </div>
    </div>
  )
}
