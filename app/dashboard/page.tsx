import { DashboardHeader } from '@/components/dashboard/header'
import { StatCard } from '@/components/dashboard/stat-card'
import {
  PlannedVsActualChart,
  WeeklyTrendChart,
  CategoryDistributionChart,
  ProductivityProgress,
} from '@/components/dashboard/dashboard-charts'
import { dailyMetrics, calculateCurrentStreak } from '@/lib/dummy-data'
import { Activity, Flame, CheckCircle2, Clock } from 'lucide-react'

export default function DashboardPage() {
  const latestMetric = dailyMetrics[dailyMetrics.length - 1]
  const currentStreak = calculateCurrentStreak()

  const totalCompleted = dailyMetrics.reduce(
    (sum, m) => sum + m.tasksCompleted,
    0
  )

  const avgActual = Math.round(
    dailyMetrics.reduce((sum, m) => sum + m.actualMinutes, 0) /
      dailyMetrics.length
  )

  return (
    <>
      <DashboardHeader title="Dashboard" />
      <main className="space-y-6 p-6">
        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Productivity Score"
            value={`${latestMetric.productivityScore}%`}
            subtitle="Today's performance"
            icon={Activity}
            variant="accent"
          />
          <StatCard
            title="Current Streak"
            value={currentStreak}
            subtitle="days maintaining focus"
            icon={Flame}
            variant="success"
          />
          <StatCard
            title="Tasks Completed"
            value={totalCompleted}
            subtitle="Total this month"
            icon={CheckCircle2}
          />
          <StatCard
            title="Avg Daily Time"
            value={`${avgActual}m`}
            subtitle="Tracked this month"
            icon={Clock}
          />
        </div>

        {/* Charts Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          <PlannedVsActualChart />
          <ProductivityProgress />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <WeeklyTrendChart />
          <CategoryDistributionChart />
        </div>
      </main>
    </>
  )
}
