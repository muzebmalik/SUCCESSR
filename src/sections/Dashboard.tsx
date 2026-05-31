import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { DayTimeline } from '../components/DayTimeline'
import { Badge } from '../components/ui'
import { QUOTE_CATEGORY_LABELS } from '../data/quotes'
import { useApp } from '../store/AppContext'
import { getDailyQuote } from '../utils/dailyQuote'
import { getTodayHeaderInfo } from '../utils/todayHeader'

export function Dashboard() {
  const { state } = useApp()
  const today = getTodayHeaderInfo(state)
  const dailyQuote = getDailyQuote()

  return (
    <div className="view dashboard-view">
      <motion.header
        className="today-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="today-header__date-row">
          <time className="today-header__date" dateTime={today.isoDate}>
            {today.dateFormatted}
          </time>
          <span className="today-header__sep" aria-hidden>
            ·
          </span>
          <span className="today-header__weekday-small">{today.weekday}</span>
        </div>
        <h1
          className={`today-header__journey-day ${today.journeyStarted ? 'today-header__journey-day--live' : ''}`}
        >
          {today.journeyDayLabel}
        </h1>
        <p className="today-header__status">{today.statusMessage}</p>

        <blockquote className="today-header__quote">
          <Quote size={20} className="today-header__quote-icon" aria-hidden />
          <div className="today-header__quote-body">
            <p className="today-header__quote-text">&ldquo;{dailyQuote.text}&rdquo;</p>
            <footer className="today-header__quote-foot">
              <Badge tone="accent">{QUOTE_CATEGORY_LABELS[dailyQuote.category]}</Badge>
              {dailyQuote.author && (
                <cite className="today-header__quote-author">— {dailyQuote.author}</cite>
              )}
            </footer>
          </div>
        </blockquote>
      </motion.header>

      <DayTimeline />
    </div>
  )
}
