"use client";

import {
  PlannedVsActualChart,
  WeeklyTrendChart,
  CategoryDistributionChart,
  ProductivityProgress,
} from "@/components/dashboard/dashboard-charts";

export default function DashboardPage() {
  return (
    <div className="grid gap-6 p-6 md:grid-cols-2">
      <PlannedVsActualChart />
      <WeeklyTrendChart />
      <CategoryDistributionChart />
      <ProductivityProgress />
    </div>
  );
}