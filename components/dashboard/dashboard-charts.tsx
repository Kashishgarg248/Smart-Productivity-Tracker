"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { generateWeeklySummary, dailyMetrics } from "@/lib/dummy-data";

export function PlannedVsActualChart() {
  const data = generateWeeklySummary();

  return (
    <Card className="border-border p-6">
      <h3 className="mb-4 text-lg font-semibold">Planned vs Actual</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="week" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="plannedTotal" fill="#8884d8" />
          <Bar dataKey="actualTotal" fill="#82ca9d" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}

export function WeeklyTrendChart() {
  const last7Days = dailyMetrics.slice(-7).map((metric) => ({
    date: new Date(metric.date).toLocaleDateString("en-US", {
      weekday: "short",
    }),
    score: metric.productivityScore,
  }));

  return (
    <Card className="border-border p-6">
      <h3 className="mb-4 text-lg font-semibold">Weekly Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={last7Days}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="score" stroke="#8884d8" />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}

export function CategoryDistributionChart() {
  const data = [
    { name: "Work", value: 45 },
    { name: "Learning", value: 20 },
    { name: "Exercise", value: 20 },
    { name: "Personal", value: 15 },
  ];

  const colors = ["#8884d8", "#82ca9d", "#ffc658", "#ff7f7f"];

  return (
    <Card className="border-border p-6">
      <h3 className="mb-4 text-lg font-semibold">Time Distribution</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie data={data} dataKey="value" outerRadius={80}>
            {data.map((_, i) => (
              <Cell key={i} fill={colors[i]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
}

export function ProductivityProgress() {
  const [mounted, setMounted] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const latest = dailyMetrics[dailyMetrics.length - 1];
    setScore(latest.productivityScore);
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const circumference = 2 * Math.PI * 90;
  const offset = circumference - (score / 100) * circumference;

  return (
    <Card className="border-border p-6">
      <h3 className="mb-4 text-lg font-semibold">Today's Score</h3>

      <div className="flex flex-col items-center">
        <svg viewBox="0 0 200 200" className="h-48 w-48">
          <circle cx="100" cy="100" r="90" fill="none" stroke="#eee" strokeWidth="8" />
          <circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke="#8884d8"
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>

        <h2 className="text-3xl font-bold mt-2">{score}</h2>
      </div>
    </Card>
  );
}