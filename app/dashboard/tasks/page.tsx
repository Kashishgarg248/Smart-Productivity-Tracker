'use client'

import { useState } from 'react'
import { DashboardHeader } from '@/components/dashboard/header'
import { TaskForm } from '@/components/dashboard/task-form'
import { TaskList } from '@/components/dashboard/task-list'
import { tasks as initialTasks } from '@/lib/dummy-data'
import type { Task } from '@/lib/types'

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)

  const handleCreateTask = (newTask: any) => {
    const task: Task = {
      id: Date.now().toString(),
      ...newTask,
      date: new Date(),
      completed: false,
      actualMinutes: 0,
    }
    setTasks([...tasks, task])
  }

  const handleToggleTask = (taskId: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              completed: !task.completed,
              actualMinutes: task.completed ? 0 : task.plannedMinutes,
            }
          : task
      )
    )
  }

  const handleDeleteTask = (taskId: string) => {
    setTasks(tasks.filter((task) => task.id !== taskId))
  }

  return (
    <>
      <DashboardHeader title="Task Management" />
      <main className="space-y-6 p-6">
        <TaskForm onSubmit={handleCreateTask} />
        <TaskList
          tasks={tasks}
          onToggle={handleToggleTask}
          onDelete={handleDeleteTask}
        />
      </main>
    </>
  )
}
