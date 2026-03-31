export interface Task {
  id: string
  title: string
  description?: string
  plannedMinutes: number
  actualMinutes: number
  category: 'work' | 'personal' | 'learning' | 'exercise'
  date: Date
  completed: boolean
  notes?: string
}

export interface DailyMetric {
  date: Date
  plannedMinutes: number
  actualMinutes: number
  tasksCompleted: number
  tasksTotal: number
  productivityScore: number
}

export interface WeeklyStats {
  weekStart: Date
  plannedTotal: number
  actualTotal: number
  completionRate: number
  averageProductivityScore: number
  bestDay: string
}

export interface User {
  id: string
  email: string
  name: string
  createdAt: Date
  lastLogin: Date
}
