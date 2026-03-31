import type { Metadata } from 'next'
import { Sidebar } from '@/components/dashboard/sidebar'

export const metadata: Metadata = {
  title: 'Dashboard | Smart Procrastination Tracker',
  description: 'Your productivity dashboard',
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex w-full flex-col md:ml-0">
        {children}
      </div>
    </div>
  )
}
