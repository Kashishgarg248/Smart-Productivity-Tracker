'use client'

import { Card } from '@/components/ui/card'
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { dailyMetrics } from '@/lib/dummy-data'

export function MonthlyProductivityChart() {
  const data = dailyMetrics.map((metric) => ({
    date: metric.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    score: metric.productivityScore,
  }))

  return (
    <Card className="border-border p-6">
      <h3 className="mb-4 text-lg font-semibold text-foreground">
        30-Day Productivity Trend
      </h3>
      <ResponsiveContainer width="100%" height={400}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 12 }}
            stroke="var(--muted-foreground)"
          />
          <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--card)',
              border: `1px solid var(--border)`,
            }}
            labelStyle={{ color: 'var(--foreground)' }}
          />
          <Area
            type="monotone"
            dataKey="score"
            stroke="var(--chart-1)"
            fillOpacity={1}
            fill="url(#colorScore)"
            name="Productivity Score"
          />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  )
}

export function TimeCompletionChart() {
  const data = dailyMetrics.map((metric) => ({
    date: metric.date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
    planned: metric.plannedMinutes,
    actual: metric.actualMinutes,
  })).slice(-14) // Last 14 days

  return (
    <Card className="border-border p-6">
      <h3 className="mb-4 text-lg font-semibold text-foreground">
        14-Day Time Tracking
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 11 }}
            angle={-45}
            textAnchor="end"
            height={80}
            stroke="var(--muted-foreground)"
          />
          <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--card)',
              border: `1px solid var(--border)`,
            }}
            labelStyle={{ color: 'var(--foreground)' }}
          />
          <Legend />
          <Bar dataKey="planned" fill="var(--chart-2)" name="Planned (min)" />
          <Bar dataKey="actual" fill="var(--chart-1)" name="Actual (min)" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}

export function CompletionRateChart() {
  const data = dailyMetrics.slice(-7).map((metric) => ({
    date: metric.date.toLocaleDateString('en-US', { weekday: 'short' }),
    completed: metric.tasksCompleted,
    total: metric.tasksTotal,
    rate: Math.round((metric.tasksCompleted / metric.tasksTotal) * 100),
  }))

  return (
    <Card className="border-border p-6">
      <h3 className="mb-4 text-lg font-semibold text-foreground">
        Weekly Completion Rate
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 12 }}
            stroke="var(--muted-foreground)"
          />
          <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--card)',
              border: `1px solid var(--border)`,
            }}
            labelStyle={{ color: 'var(--foreground)' }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="rate"
            stroke="var(--chart-3)"
            strokeWidth={2}
            dot={{ fill: 'var(--chart-3)', r: 4 }}
            name="Completion Rate (%)"
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  )
}

export function ProductivityCorrelationChart() {
  const data = dailyMetrics.map((metric) => ({
    completed: metric.tasksCompleted,
    score: metric.productivityScore,
  }))

  return (
    <Card className="border-border p-6">
      <h3 className="mb-4 text-lg font-semibold text-foreground">
        Tasks vs Productivity Score
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis
            dataKey="completed"
            type="number"
            tick={{ fontSize: 12 }}
            stroke="var(--muted-foreground)"
            label={{ value: 'Tasks Completed', position: 'insideBottom', offset: -10 }}
          />
          <YAxis
            dataKey="score"
            type="number"
            tick={{ fontSize: 12 }}
            stroke="var(--muted-foreground)"
            label={{ value: 'Productivity Score', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--card)',
              border: `1px solid var(--border)`,
            }}
            labelStyle={{ color: 'var(--foreground)' }}
            cursor={{ strokeDasharray: '3 3' }}
          />
          <Scatter
            dataKey="score"
            data={data}
            fill="var(--chart-2)"
            name="Correlation"
          />
        </ScatterChart>
      </ResponsiveContainer>
    </Card>
  )
}

export function ProductivityHeatmapChart() {
  const data = dailyMetrics.slice(-28).map((metric) => ({
    date: metric.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    dayOfWeek: metric.date.toLocaleDateString('en-US', { weekday: 'short' }),
    score: metric.productivityScore,
  }))

  // Group by week
  const weeks = []
  for (let i = 0; i < data.length; i += 7) {
    weeks.push({
      week: `Week ${Math.floor(i / 7) + 1}`,
      days: data.slice(i, i + 7),
    })
  }

  return (
    <Card className="border-border p-6">
      <h3 className="mb-4 text-lg font-semibold text-foreground">
        Productivity Heatmap
      </h3>
      <div className="space-y-4">
        {weeks.map((week, weekIdx) => (
          <div key={weekIdx} className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground">
              {week.week}
            </p>
            <div className="flex gap-1">
              {week.days.map((day, dayIdx) => {
                const intensity = day.score / 100
                return (
                  <div
                    key={dayIdx}
                    className="flex h-8 w-8 items-center justify-center rounded text-xs font-semibold"
                    style={{
                      backgroundColor: `rgba(var(--chart-1-rgb), ${intensity})`,
                      color: intensity > 0.5 ? 'white' : 'var(--foreground)',
                    }}
                    title={`${day.dayOfWeek}: ${day.score}/100`}
                  >
                    {day.score}
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
