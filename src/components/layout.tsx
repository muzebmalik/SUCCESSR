import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from './ui'

export function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string
  title: string
  description: string
  action?: ReactNode
}) {
  return (
    <header className="page-header">
      <div className="page-header__copy">
        {eyebrow && <span className="page-header__eyebrow">{eyebrow}</span>}
        <h1 className="page-header__title">{title}</h1>
        <p className="page-header__desc">{description}</p>
      </div>
      {action && <div className="page-header__action">{action}</div>}
    </header>
  )
}

export function Tip({ children }: { children: ReactNode }) {
  return (
    <div className="tip" role="note">
      <span className="tip__dot" aria-hidden />
      <p>{children}</p>
    </div>
  )
}

export function EmptyState({
  icon: Icon,
  title,
  hint,
  actionLabel,
  onAction,
}: {
  icon: LucideIcon
  title: string
  hint: string
  actionLabel?: string
  onAction?: () => void
}) {
  return (
    <div className="empty-state">
      <div className="empty-state__visual">
        <Icon size={28} strokeWidth={1.5} />
      </div>
      <h3 className="empty-state__title">{title}</h3>
      <p className="empty-state__hint">{hint}</p>
      {actionLabel && onAction && (
        <Button onClick={onAction} className="empty-state__btn">
          {actionLabel}
        </Button>
      )}
    </div>
  )
}

export function StatTile({
  label,
  value,
  sub,
  icon: Icon,
  variant = 'default',
}: {
  label: string
  value: string | number
  sub?: string
  icon?: LucideIcon
  variant?: 'default' | 'accent' | 'warm' | 'cool'
}) {
  return (
    <div className={`stat-tile stat-tile--${variant}`}>
      {Icon && (
        <div className="stat-tile__icon">
          <Icon size={18} strokeWidth={2} />
        </div>
      )}
      <span className="stat-tile__label">{label}</span>
      <span className="stat-tile__value">{value}</span>
      {sub && <span className="stat-tile__sub">{sub}</span>}
    </div>
  )
}
