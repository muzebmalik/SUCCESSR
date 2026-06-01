import { CheckCircle2, Flame, Sparkles, Target, TrendingUp } from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { PageHeader, StatTile } from '../components/layout'
import { Badge, Card, ProgressRing } from '../components/ui'
import { useApp } from '../store/AppContext'
import { dayOfWeek } from '../utils/dates'
import { getJourneyHeaderInfo } from '../utils/journey'
import {
  computeStreak,
  getOverallProgress,
  getWeeklyCompletionData,
} from '../utils/stats'

export function Progress() {
  const { state, getRoutineTaskState } = useApp()
  const dow = dayOfWeek()
  const streak = computeStreak(state.dailyLogs)
  const progress = getOverallProgress(state, dow)
  const chartData = getWeeklyCompletionData(state)
  const journey = getJourneyHeaderInfo(state)

  const activeRoutines = state.routines.filter((r) => r.activeDays.includes(dow))
  const todayTasks = activeRoutines.flatMap((r) => r.tasks)
  const doneCount = todayTasks.filter((t) => getRoutineTaskState(t.id) === 'completed').length
  const totalTasks = todayTasks.length
  const allDone = totalTasks > 0 && doneCount === totalTasks

  return (
    <div className="view progress-view">
      <PageHeader
        eyebrow="Track your growth"
        title="Progress"
        description="Streaks, momentum, and weekly rhythm — see how consistent you are with your goals."
      />

      <section className="today-hero progress-hero">
        <Card variant="elevated" className="today-hero__score today-hero__score--wide" padding="lg">
          <ProgressRing percent={progress} size={108} label="today" />
          <div className="today-hero__score-text">
            <span className="today-hero__score-title">
              {allDone ? 'You crushed it!' : "Today's momentum"}
            </span>
            <span className="today-hero__score-sub">
              {doneCount} of {totalTasks || 0} routine tasks done
            </span>
            {journey.journeyStarted && (
              <span className="today-hero__score-sub">{journey.statusMessage}</span>
            )}
          </div>
        </Card>
      </section>

      <div className="stat-row">
        <Card variant="soft" className="stat-row__card">
          <StatTile
            label="Day streak"
            value={streak}
            sub={streak === 1 ? 'day' : 'days in a row'}
            icon={Flame}
            variant="warm"
          />
        </Card>
        <Card variant="soft" className="stat-row__card">
          <StatTile label="Active goals" value={state.goals.length} icon={Target} variant="accent" />
        </Card>
        <Card variant="soft" className="stat-row__card">
          <StatTile label="Dreams saved" value={state.wishes.length} icon={Sparkles} variant="cool" />
        </Card>
      </div>

      <section className="panel">
        <div className="panel__head">
          <h2 className="panel__title">
            <TrendingUp size={18} style={{ display: 'inline', marginRight: 6, verticalAlign: -3 }} />
            Your week at a glance
          </h2>
          <Badge tone="accent">Completion</Badge>
        </div>
        <Card variant="elevated" padding="lg" className="chart-panel">
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={chartData} margin={{ top: 12, right: 12, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="progressAreaFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="var(--accent)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="4 4" stroke="var(--border)" vertical={false} />
              <XAxis
                dataKey="day"
                tick={{ fill: 'var(--text-secondary)', fontSize: 12, fontFamily: 'var(--font)' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                domain={[0, 100]}
                tickFormatter={(v) => `${v}%`}
              />
              <Tooltip
                contentStyle={{
                  background: 'var(--surface-elevated)',
                  border: '1px solid var(--border-strong)',
                  borderRadius: '12px',
                  boxShadow: 'var(--shadow-md)',
                  fontFamily: 'var(--font)',
                  fontSize: '13px',
                }}
                formatter={(value: number) => [`${value}%`, 'Progress']}
              />
              <Area
                type="monotone"
                dataKey="percent"
                stroke="var(--accent)"
                strokeWidth={2.5}
                fill="url(#progressAreaFill)"
                dot={{ fill: 'var(--accent)', r: 4, strokeWidth: 0 }}
                activeDot={{ r: 6, fill: 'var(--accent)', stroke: 'var(--surface)', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </section>

      <section className="panel">
        <h2 className="panel__title">Today&apos;s routine summary</h2>
        {activeRoutines.length === 0 ? (
          <Card variant="outline" padding="lg">
            <p className="text-muted">No routines scheduled for today. Add and check them off on the Today page.</p>
          </Card>
        ) : (
          <div className="routine-pills">
            {activeRoutines.map((r) => {
              const done = r.tasks.filter((t) => getRoutineTaskState(t.id) === 'completed').length
              const total = r.tasks.length
              const pct = total ? Math.round((done / total) * 100) : 0
              return (
                <Card key={r.id} variant="soft" className="routine-pill routine-pill--static">
                  <div className="routine-pill__top">
                    <span className="routine-pill__name">{r.name}</span>
                    {pct === 100 && total > 0 && (
                      <CheckCircle2 size={16} className="routine-pill__done" />
                    )}
                  </div>
                  <div className="routine-pill__bar">
                    <span style={{ width: `${pct}%` }} />
                  </div>
                  <span className="routine-pill__meta">
                    {done} of {total} tasks · {pct}%
                  </span>
                </Card>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}
