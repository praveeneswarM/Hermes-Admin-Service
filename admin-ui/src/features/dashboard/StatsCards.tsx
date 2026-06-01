'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { FileText, Clock, CheckCircle, XCircle } from 'lucide-react';
import { DashboardStats } from '@/types';

interface StatsCardsProps {
  stats?: DashboardStats;
  isLoading: boolean;
}

export function StatsCards({ stats, isLoading }: StatsCardsProps) {
  const cardData = [
    {
      title: 'Total Applications',
      value: stats?.total ?? 0,
      icon: FileText,
      colorClass: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
      description: 'Accumulated insurance reviews',
    },
    {
      title: 'Pending Reviews',
      value: stats?.pending ?? 0,
      icon: Clock,
      colorClass: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
      description: 'Awaiting verification status',
    },
    {
      title: 'Approved Requests',
      value: stats?.approved ?? 0,
      icon: CheckCircle,
      colorClass: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
      description: 'Accepted and active contracts',
    },
    {
      title: 'Rejected Requests',
      value: stats?.rejected ?? 0,
      icon: XCircle,
      colorClass: 'text-rose-500 bg-rose-500/10 border-rose-500/20',
      description: 'Denied insurance submissions',
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cardData.map((card, idx) => {
        const Icon = card.icon;
        return (
          <Card key={idx} className="border border-border bg-card shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-semibold tracking-wider uppercase text-muted-foreground">
                {card.title}
              </CardTitle>
              <div className={`rounded-lg p-2 border ${card.colorClass}`}>
                <Icon className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-2 mt-1">
                  <Skeleton className="h-8 w-24" />
                  <Skeleton className="h-4 w-36" />
                </div>
              ) : (
                <>
                  <div className="text-3xl font-extrabold tracking-tight">{card.value}</div>
                  <p className="text-xs text-muted-foreground mt-1">{card.description}</p>
                </>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
