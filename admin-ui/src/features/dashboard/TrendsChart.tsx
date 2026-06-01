'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { MONTHS } from '@/constants';
import { AnalyticsDataPoint } from '@/types';
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';

interface TrendsChartProps {
  data?: AnalyticsDataPoint[];
  isLoading: boolean;
}

export function TrendsChart({ data, isLoading }: TrendsChartProps) {
  // Map raw analytical points to presentation labels
  const chartData = (data || []).map((point) => ({
    name: `${MONTHS[point.month - 1] || `M${point.month}`} ${point.year}`,
    Total: point.total,
    Approved: point.approved,
    Rejected: point.rejected,
  }));

  return (
    <Card className="border border-border bg-card shadow-sm hover:shadow-md transition-all duration-300">
      <CardHeader className="flex flex-col space-y-1">
        <CardTitle className="text-lg font-bold">Monthly Trends</CardTitle>
        <CardDescription className="text-xs text-muted-foreground">
          Analytics showing request submission totals compared with approvals and rejections.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="w-full h-[350px] flex flex-col justify-between">
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-[280px] w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        ) : chartData.length === 0 ? (
          <div className="w-full h-[350px] flex items-center justify-center border border-dashed rounded-lg text-sm text-muted-foreground">
            No analytics data recorded yet.
          </div>
        ) : (
          <div className="w-full h-[350px] mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={chartData}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted/30" />
                <XAxis 
                  dataKey="name" 
                  className="text-xs fill-muted-foreground font-medium"
                  tickLine={false}
                />
                <YAxis 
                  className="text-xs fill-muted-foreground font-medium"
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    borderColor: 'hsl(var(--border))',
                    borderRadius: '8px',
                    color: 'hsl(var(--foreground))',
                    fontSize: '12px',
                    fontWeight: 500,
                  }}
                />
                <Legend 
                  wrapperStyle={{ fontSize: '11px', paddingTop: '15px' }}
                />
                <Bar 
                  dataKey="Total" 
                  fill="hsl(var(--primary))" 
                  radius={[4, 4, 0, 0]} 
                  maxBarSize={50}
                  opacity={0.8}
                />
                <Line 
                  type="monotone" 
                  dataKey="Approved" 
                  stroke="hsl(var(--success))" 
                  strokeWidth={2.5}
                  dot={{ r: 4, strokeWidth: 1 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="Rejected" 
                  stroke="hsl(var(--destructive))" 
                  strokeWidth={2.5}
                  dot={{ r: 4, strokeWidth: 1 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
