import type { Task, DailyMetric } from './types'

// Generate dates for the past 30 days
const getDatesForLast30Days = () => {
  const dates = []
  for (let i = 29; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    date.setHours(0, 0, 0, 0)
    dates.push(date)
  }
  return dates
}

export const tasks: Task[] = [
  {
    id: '1',
    title: 'Complete quarterly report',
    description: 'Finalize Q1 financial and performance metrics',
    plannedMinutes: 120,
    actualMinutes: 145,
    category: 'work',
    date: new Date(new Date().setDate(new Date().getDate() - 2)),
    completed: true,
    notes: 'Took longer due to data validation',
  },
  {
    id: '2',
    title: 'Review pull requests',
    plannedMinutes: 90,
    actualMinutes: 75,
    category: 'work',
    date: new Date(new Date().setDate(new Date().getDate() - 1)),
    completed: true,
    notes: 'All PRs approved',
  },
  {
    id: '3',
    title: 'Learn TypeScript generics',
    plannedMinutes: 60,
    actualMinutes: 120,
    category: 'learning',
    date: new Date(),
    completed: false,
    notes: 'Deep dive session',
  },
  {
    id: '4',
    title: 'Team standup meeting',
    plannedMinutes: 30,
    actualMinutes: 35,
    category: 'work',
    date: new Date(),
    completed: true,
  },
  {
    id: '5',
    title: 'Morning run',
    plannedMinutes: 45,
    actualMinutes: 50,
    category: 'exercise',
    date: new Date(new Date().setDate(new Date().getDate() - 3)),
    completed: true,
  },
  {
    id: '6',
    title: 'Project planning',
    plannedMinutes: 75,
    actualMinutes: 0,
    category: 'work',
    date: new Date(new Date().setDate(new Date().getDate() + 1)),
    completed: false,
  },
  {
    id: '7',
    title: 'Read technical blog',
    plannedMinutes: 30,
    actualMinutes: 25,
    category: 'learning',
    date: new Date(new Date().setDate(new Date().getDate() - 5)),
    completed: true,
  },
  {
    id: '8',
    title: 'Yoga session',
    plannedMinutes: 60,
    actualMinutes: 60,
    category: 'exercise',
    date: new Date(new Date().setDate(new Date().getDate() - 4)),
    completed: true,
  },
]

// Generate daily metrics for the past 30 days
const generateDailyMetrics = (): DailyMetric[] => {
  const dates = getDatesForLast30Days()
  const metrics: DailyMetric[] = []

  dates.forEach((date, index) => {
    const baseScore = 65 + Math.sin(index / 5) * 20
    const variance = Math.random() * 20 - 10
    const productivityScore = Math.min(100, Math.max(30, baseScore + variance))

    const plannedMinutes = 240 + Math.random() * 120 - 60
    const actualMinutes = plannedMinutes * (0.6 + Math.random() * 0.4)

    metrics.push({
      date: new Date(date),
      plannedMinutes: Math.round(plannedMinutes),
      actualMinutes: Math.round(actualMinutes),
      tasksCompleted: Math.floor(4 + Math.random() * 4),
      tasksTotal: Math.floor(6 + Math.random() * 4),
      productivityScore: Math.round(productivityScore),
    })
  })

  return metrics
}

export const dailyMetrics = generateDailyMetrics()

// Heatmap data for the calendar view
export const generateHeatmapData = () => {
  const heatmapData: { date: string; value: number }[] = []
  const dates = getDatesForLast30Days()

  dates.forEach((date) => {
    const metric = dailyMetrics.find(
      (m) =>
        m.date.toDateString() === date.toDateString()
    )
    heatmapData.push({
      date: date.toISOString().split('T')[0],
      value: metric?.productivityScore || 0,
    })
  })

  return heatmapData
}

// Weekly summary data
export const generateWeeklySummary = () => {
  const weeks = []
  const today = new Date()

  for (let w = 3; w >= 0; w--) {
    const weekStart = new Date(today)
    weekStart.setDate(today.getDate() - (today.getDay() + 7 * w))
    weekStart.setHours(0, 0, 0, 0)

    const weekEnd = new Date(weekStart)
    weekEnd.setDate(weekStart.getDate() + 6)

    const weekMetrics = dailyMetrics.filter(
      (m) => m.date >= weekStart && m.date <= weekEnd
    )

    const plannedTotal = weekMetrics.reduce(
      (sum, m) => sum + m.plannedMinutes,
      0
    )
    const actualTotal = weekMetrics.reduce(
      (sum, m) => sum + m.actualMinutes,
      0
    )

    weeks.push({
      week: `Week of ${weekStart.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      })}`,
      plannedTotal,
      actualTotal,
      completionRate:
        plannedTotal > 0 ? Math.round((actualTotal / plannedTotal) * 100) : 0,
    })
  }

  return weeks
}

// Streak data
export const calculateCurrentStreak = (): number => {
  let streak = 0
  const sortedMetrics = [...dailyMetrics].sort(
    (a, b) => b.date.getTime() - a.date.getTime()
  )

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  for (const metric of sortedMetrics) {
    const metricDate = new Date(metric.date)
    metricDate.setHours(0, 0, 0, 0)

    const daysDiff = Math.floor(
      (today.getTime() - metricDate.getTime()) / (1000 * 60 * 60 * 24)
    )

    if (daysDiff === streak && metric.productivityScore >= 50) {
      streak++
    } else if (daysDiff > streak) {
      break
    }
  }

  return streak
}
