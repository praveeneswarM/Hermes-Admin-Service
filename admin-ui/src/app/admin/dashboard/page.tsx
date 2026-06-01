'use client';

import React from 'react';
import { StatsCards, TrendsChart, RecentRequestsTable } from '@/features/dashboard';
import { useDashboardStats, useDashboardAnalytics } from '@/hooks/useInsuranceRequests';
import { ShieldCheck } from 'lucide-react';

export default function DashboardPage() {
  const { data: stats, isLoading: statsLoading } = useDashboardStats();
  const { data: analytics, isLoading: analyticsLoading } = useDashboardAnalytics();

  return (
    <div className="space-y-6">
      {/* Welcome banner grid */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900/40 border p-6 rounded-2xl">
        <div className="space-y-1">
          <h1 className="text-2xl font-black tracking-tight text-foreground flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-primary animate-pulse" />
            Dashboard
          </h1>
          <p className="text-xs text-muted-foreground font-medium">
            Welcome to the Hermes Admin center. Review and act on insurance verification requests.
          </p>
        </div>
      </div>

      {/* Aggregate Counts Row */}
      <StatsCards stats={stats} isLoading={statsLoading} />

      {/* Analytics Visualization and Recent Request Table Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TrendsChart data={analytics} isLoading={analyticsLoading} />
        </div>
        <div className="lg:col-span-1">
          <RecentRequestsTable />
        </div>
      </div>
    </div>
  );
}
