'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FieldGroup, FieldLabel } from '@/components/ui/field'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface TaskFormProps {
  onSubmit: (task: any) => void
}

export function TaskForm({ onSubmit }: TaskFormProps) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('work')
  const [plannedMinutes, setPlannedMinutes] = useState('60')
  const [description, setDescription] = useState('')
  const [isOpen, setIsOpen] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    onSubmit({
      title,
      category,
      plannedMinutes: parseInt(plannedMinutes),
      description,
    })

    setTitle('')
    setCategory('work')
    setPlannedMinutes('60')
    setDescription('')
    setIsOpen(false)
  }

  return (
    <Card className="border-border p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Create Task</h3>
          <Button
            variant="outline"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? 'Cancel' : 'New Task'}
          </Button>
        </div>

        {isOpen && (
          <form onSubmit={handleSubmit} className="space-y-4 border-t border-border pt-4">
            <FieldGroup>
              <FieldLabel>Task title</FieldLabel>
              <Input
                type="text"
                placeholder="What do you want to accomplish?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="h-10"
              />
            </FieldGroup>

            <FieldGroup>
              <FieldLabel>Description</FieldLabel>
              <Input
                type="text"
                placeholder="Add details (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="h-10"
              />
            </FieldGroup>

            <div className="grid gap-4 md:grid-cols-2">
              <FieldGroup>
                <FieldLabel>Category</FieldLabel>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="work">Work</SelectItem>
                    <SelectItem value="learning">Learning</SelectItem>
                    <SelectItem value="exercise">Exercise</SelectItem>
                    <SelectItem value="personal">Personal</SelectItem>
                  </SelectContent>
                </Select>
              </FieldGroup>

              <FieldGroup>
                <FieldLabel>Planned time (minutes)</FieldLabel>
                <Input
                  type="number"
                  min="5"
                  step="5"
                  value={plannedMinutes}
                  onChange={(e) => setPlannedMinutes(e.target.value)}
                  className="h-10"
                />
              </FieldGroup>
            </div>

            <Button type="submit" className="w-full">
              Create Task
            </Button>
          </form>
        )}
      </div>
    </Card>
  )
}
