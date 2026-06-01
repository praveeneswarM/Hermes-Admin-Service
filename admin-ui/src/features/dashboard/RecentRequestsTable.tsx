'use client';

import React from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useInsuranceRequests } from '@/hooks/useInsuranceRequests';
import { STATUS_CONFIG, ROUTES } from '@/constants';
import { formatDate, formatCurrency } from '@/lib/utils';
import { ArrowRight, FileQuestion } from 'lucide-react';

export function RecentRequestsTable() {
  const { data, isLoading } = useInsuranceRequests({ page: 1, limit: 5 });
  const requests = data?.data || [];

  return (
    <Card className="border border-border bg-card shadow-sm hover:shadow-md transition-all duration-300">
      <CardHeader className="flex flex-row items-center justify-between pb-4 space-y-0">
        <div className="flex flex-col space-y-1">
          <CardTitle className="text-lg font-bold">Recent Requests</CardTitle>
          <CardDescription className="text-xs text-muted-foreground">
            A list of the latest 5 insurance applications submitted for review.
          </CardDescription>
        </div>
        <Button variant="outline" size="sm" asChild className="text-xs border-muted hover:bg-muted">
          <Link href={ROUTES.INSURANCES} className="flex items-center gap-1.5">
            View All
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-2.5">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        ) : requests.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 border border-dashed rounded-xl">
            <FileQuestion className="h-10 w-10 text-muted-foreground/50 mb-3" />
            <p className="text-sm font-medium text-muted-foreground">No recent requests found</p>
          </div>
        ) : (
          <div className="relative overflow-x-auto rounded-lg border">
            <Table>
              <TableHeader className="bg-muted/40">
                <TableRow>
                  <TableHead className="font-semibold text-xs text-muted-foreground">Policy Number</TableHead>
                  <TableHead className="font-semibold text-xs text-muted-foreground">Customer</TableHead>
                  <TableHead className="font-semibold text-xs text-muted-foreground">Policy Type</TableHead>
                  <TableHead className="font-semibold text-xs text-muted-foreground">Coverage</TableHead>
                  <TableHead className="font-semibold text-xs text-muted-foreground">Date</TableHead>
                  <TableHead className="font-semibold text-xs text-muted-foreground">Status</TableHead>
                  <TableHead className="text-right font-semibold text-xs text-muted-foreground">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {requests.map((request) => {
                  const statusConf = STATUS_CONFIG[request.status];
                  return (
                    <TableRow key={request._id} className="hover:bg-muted/20 transition-colors">
                      <TableCell className="font-semibold text-xs">{request.policyNumber}</TableCell>
                      <TableCell className="text-xs">
                        <div className="font-medium">{request.customerName}</div>
                        <div className="text-[10px] text-muted-foreground">{request.customerEmail}</div>
                      </TableCell>
                      <TableCell className="text-xs font-medium">{request.policyType}</TableCell>
                      <TableCell className="text-xs font-semibold">
                        {formatCurrency(request.coverageAmount)}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {formatDate(request.createdAt)}
                      </TableCell>
                      <TableCell className="text-xs">
                        <Badge 
                          variant={statusConf.variant}
                          className="font-semibold text-[10px] tracking-wide uppercase px-2 py-0.5"
                        >
                          {statusConf.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" asChild className="h-8 text-xs font-medium text-primary hover:text-primary/80 hover:bg-primary/10">
                          <Link href={ROUTES.INSURANCE_DETAIL(request._id)}>
                            View
                          </Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
