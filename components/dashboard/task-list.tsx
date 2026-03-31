'use client'

import { useState, useMemo } from 'react'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { CheckCircle2, Circle, Trash2, Search } from 'lucide-react'
import type { Task } from '@/lib/types'

interface TaskListProps {
  tasks: Task[]
  onToggle: (taskId: string) => void
  onDelete: (taskId: string) => void
}

export function TaskList({ tasks, onToggle, onDelete }: TaskListProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
      const matchesCategory = filterCategory === 'all' || task.category === filterCategory
      return matchesSearch && matchesCategory
    })
  }, [tasks, searchTerm, filterCategory])

  const categoryColors: Record<string, string> = {
    work: 'bg-blue-500/10 text-blue-700 dark:text-blue-400',
    learning: 'bg-purple-500/10 text-purple-700 dark:text-purple-400',
    exercise: 'bg-green-500/10 text-green-700 dark:text-green-400',
    personal: 'bg-orange-500/10 text-orange-700 dark:text-orange-400',
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="h-10 pl-10"
          />
        </div>
        <div className="flex gap-2">
          {['all', 'work', 'learning', 'exercise', 'personal'].map((cat) => (
            <Button
              key={cat}
              variant={filterCategory === cat ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterCategory(cat)}
              className="capitalize"
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {filteredTasks.length === 0 ? (
          <Card className="border-border p-8 text-center">
            <p className="text-muted-foreground">No tasks found. Create one to get started!</p>
          </Card>
        ) : (
          filteredTasks.map((task) => (
            <Card
              key={task.id}
              className={`border-border p-4 transition-all ${
                task.completed ? 'bg-muted/50' : 'hover:bg-card'
              }`}
            >
              <div className="flex items-start gap-4">
                <button
                  onClick={() => onToggle(task.id)}
                  className="mt-1 flex-shrink-0 text-muted-foreground transition-colors hover:text-foreground"
                >
                  {task.completed ? (
                    <CheckCircle2 className="h-6 w-6 text-green-500" />
                  ) : (
                    <Circle className="h-6 w-6" />
                  )}
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <p
                        className={`font-medium ${
                          task.completed
                            ? 'text-muted-foreground line-through'
                            : 'text-foreground'
                        }`}
                      >
                        {task.title}
                      </p>
                      {task.description && (
                        <p className="mt-1 text-sm text-muted-foreground">
                          {task.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-block rounded-full px-2 py-1 text-xs font-medium capitalize ${
                        categoryColors[task.category] ||
                        categoryColors.personal
                      }`}
                    >
                      {task.category}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Planned: {task.plannedMinutes}m
                    </span>
                    {task.completed && (
                      <span className="text-xs text-green-600 dark:text-green-400">
                        Actual: {task.actualMinutes}m
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => onDelete(task.id)}
                  className="flex-shrink-0 text-muted-foreground transition-colors hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
