import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react'

export function Card({
  children,
  className = '',
  variant = 'default',
  padding = 'default',
}: {
  children: ReactNode
  className?: string
  variant?: 'default' | 'elevated' | 'soft' | 'outline'
  padding?: 'default' | 'lg' | 'none'
}) {
  return (
    <motion.article
      className={`card card--${variant} card--pad-${padding} ${className}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.article>
  )
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'soft'
  size?: 'sm' | 'md' | 'lg'
}) {
  return (
    <button
      className={`btn btn--${variant} btn--${size} ${className}`}
      type={props.type ?? 'button'}
      {...props}
    >
      {children}
    </button>
  )
}

export function IconButton({
  children,
  label,
  variant = 'ghost',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string
  variant?: 'ghost' | 'danger'
}) {
  return (
    <button
      className={`icon-btn icon-btn--${variant} ${className}`}
      type="button"
      aria-label={label}
      {...props}
    >
      {children}
    </button>
  )
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string
  hint?: string
  children: ReactNode
}) {
  return (
    <label className="field">
      <span className="field__label">{label}</span>
      {children}
      {hint && <span className="field__hint">{hint}</span>}
    </label>
  )
}

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input className="input" {...props} />
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className="input input--area" {...props} />
}

export function Select({
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className="input input--select" {...props}>
      {children}
    </select>
  )
}

export function Badge({
  children,
  tone = 'neutral',
}: {
  children: ReactNode
  tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'warm'
}) {
  return <span className={`badge badge--${tone}`}>{children}</span>
}

export function ProgressRing({
  percent,
  size = 100,
  label,
}: {
  percent: number
  size?: number
  label?: string
}) {
  const r = (size - 12) / 2
  const c = 2 * Math.PI * r
  const offset = c - (percent / 100) * c
  return (
    <div className="progress-ring-wrap" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="progress-ring" aria-hidden>
        <circle className="progress-ring__track" cx={size / 2} cy={size / 2} r={r} />
        <circle
          className="progress-ring__fill"
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeDasharray={c}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="progress-ring__center">
        <span className="progress-ring__pct">{percent}%</span>
        {label && <span className="progress-ring__lbl">{label}</span>}
      </div>
    </div>
  )
}

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
}: {
  open: boolean
  onClose: () => void
  title: string
  subtitle?: string
  children: ReactNode
}) {
  return (
    <AnimatePresence>
      {open && (
        <div className="modal-overlay" onClick={onClose} role="presentation">
          <motion.div
            className="modal"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <div className="modal__header">
              <div>
                <h2 id="modal-title" className="modal__title">
                  {title}
                </h2>
                {subtitle && <p className="modal__subtitle">{subtitle}</p>}
              </div>
              <IconButton label="Close dialog" onClick={onClose} variant="ghost">
                <X size={20} />
              </IconButton>
            </div>
            <div className="modal__body">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export function ProgressBar({ percent, color }: { percent: number; color?: string }) {
  return (
    <div className="progress-bar">
      <motion.div
        className="progress-bar__fill"
        style={{ background: color }}
        initial={{ width: 0 }}
        animate={{ width: `${percent}%` }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  )
}
