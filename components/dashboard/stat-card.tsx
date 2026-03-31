import { Card } from '@/components/ui/card'
import { LucideIcon } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon: LucideIcon
  variant?: 'default' | 'accent' | 'success'
}

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  variant = 'default',
}: StatCardProps) {
  const variantStyles = {
    default: 'bg-card border-border text-foreground',
    accent: 'bg-primary/10 border-primary/20 text-primary',
    success: 'bg-green-500/10 border-green-500/20 text-green-600 dark:text-green-400',
  }

  return (
    <Card className={`${variantStyles[variant]} border p-6`}>
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold">{value}</p>
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
        <Icon className="h-8 w-8 opacity-20" />
      </div>
    </Card>
  )
}
