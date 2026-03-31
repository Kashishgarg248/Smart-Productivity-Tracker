'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { DashboardHeader } from '@/components/dashboard/header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FieldGroup, FieldLabel } from '@/components/ui/field'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Bell, Lock, Palette, User, LogOut } from 'lucide-react'

export default function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [notifications, setNotifications] = useState(true)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <>
      <DashboardHeader title="Settings" />
      <main className="max-w-2xl space-y-6 p-6">
        {/* Appearance */}
        <Card className="border-border p-6">
          <div className="mb-6 flex items-center gap-3">
            <Palette className="h-5 w-5 text-muted-foreground" />
            <h2 className="text-xl font-semibold text-foreground">Appearance</h2>
          </div>

          <FieldGroup>
            <FieldLabel>Theme</FieldLabel>
            <Select value={theme} onValueChange={setTheme}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">Light</SelectItem>
                <SelectItem value="dark">Dark</SelectItem>
                <SelectItem value="system">System</SelectItem>
              </SelectContent>
            </Select>
          </FieldGroup>
        </Card>

        {/* Notifications */}
        <Card className="border-border p-6">
          <div className="mb-6 flex items-center gap-3">
            <Bell className="h-5 w-5 text-muted-foreground" />
            <h2 className="text-xl font-semibold text-foreground">Notifications</h2>
          </div>

          <div className="space-y-4">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={notifications}
                onChange={(e) => setNotifications(e.target.checked)}
                className="h-4 w-4 rounded border-border bg-input"
              />
              <span className="text-sm text-foreground">
                Enable daily productivity reminders
              </span>
            </label>
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                defaultChecked
                className="h-4 w-4 rounded border-border bg-input"
              />
              <span className="text-sm text-foreground">
                Weekly productivity summary emails
              </span>
            </label>
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                defaultChecked
                className="h-4 w-4 rounded border-border bg-input"
              />
              <span className="text-sm text-foreground">
                Achievement and milestone notifications
              </span>
            </label>
          </div>
        </Card>

        {/* Account */}
        <Card className="border-border p-6">
          <div className="mb-6 flex items-center gap-3">
            <User className="h-5 w-5 text-muted-foreground" />
            <h2 className="text-xl font-semibold text-foreground">Account</h2>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between rounded-lg bg-muted/50 p-3">
              <span className="text-foreground">Email</span>
              <span className="text-muted-foreground">user@example.com</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-muted/50 p-3">
              <span className="text-foreground">Member since</span>
              <span className="text-muted-foreground">March 2024</span>
            </div>
            <Button variant="outline" className="mt-4 w-full">
              <Lock className="mr-2 h-4 w-4" />
              Change password
            </Button>
          </div>
        </Card>

        {/* Danger Zone */}
        <Card className="border-border p-6">
          <h2 className="mb-6 text-xl font-semibold text-destructive">
            Danger Zone
          </h2>

          <div className="space-y-3">
            <Button variant="destructive" className="w-full">
              <LogOut className="mr-2 h-4 w-4" />
              Sign out
            </Button>
            <Button variant="outline" className="w-full text-destructive hover:text-destructive">
              Delete account
            </Button>
          </div>
        </Card>
      </main>
    </>
  )
}
