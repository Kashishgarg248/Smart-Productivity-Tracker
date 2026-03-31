import { DashboardHeader } from '@/components/dashboard/header'
import {
  MonthlyProductivityChart,
  TimeCompletionChart,
  CompletionRateChart,
  ProductivityCorrelationChart,
  ProductivityHeatmapChart,
} from '@/components/dashboard/analytics-charts'

export default function AnalyticsPage() {
  return (
    <>
      <DashboardHeader title="Analytics" />
      <main className="space-y-6 p-6">
        <MonthlyProductivityChart />
        
        <div className="grid gap-6 lg:grid-cols-2">
          <TimeCompletionChart />
          <CompletionRateChart />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <ProductivityCorrelationChart />
          <ProductivityHeatmapChart />
        </div>
      </main>
    </>
  )
}
