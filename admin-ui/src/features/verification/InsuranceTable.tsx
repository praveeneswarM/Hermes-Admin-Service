'use client';

import React from 'react';
import Link from 'next/link';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { STATUS_CONFIG, ROUTES } from '@/constants';
import { formatDate, formatCurrency } from '@/lib/utils';
import { InsuranceRequest } from '@/types';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Eye, ExternalLink, FileQuestion } from 'lucide-react';

interface InsuranceTableProps {
  requests: InsuranceRequest[];
  isLoading: boolean;
}

export function InsuranceTable({ requests, isLoading }: InsuranceTableProps) {
  return (
    <div className="relative overflow-x-auto rounded-xl border border-border bg-card shadow-sm">
      <Table>
        <TableHeader className="bg-muted/50">
          <TableRow>
            <TableHead className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">Request ID</TableHead>
            <TableHead className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">Customer Name</TableHead>
            <TableHead className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">Policy Info</TableHead>
            <TableHead className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">Premium Cost</TableHead>
            <TableHead className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">Coverage Amount</TableHead>
            <TableHead className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">Upload Date</TableHead>
            <TableHead className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">Status</TableHead>
            <TableHead className="text-right font-semibold text-xs text-muted-foreground uppercase tracking-wider">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            Array(8).fill(null).map((_, idx) => (
              <TableRow key={idx}>
                <TableCell><Skeleton className="h-4 w-16" /></TableCell>
                <TableCell>
                  <div className="space-y-1">
                    <Skeleton className="h-4 w-28" />
                    <Skeleton className="h-3 w-36" />
                  </div>
                </TableCell>
                <TableCell>
                  <div className="space-y-1">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-3 w-16" />
                  </div>
                </TableCell>
                <TableCell><Skeleton className="h-4 w-14" /></TableCell>
                <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                <TableCell><Skeleton className="h-5 w-16" /></TableCell>
                <TableCell className="text-right"><Skeleton className="h-8 w-8 rounded-full ml-auto" /></TableCell>
              </TableRow>
            ))
          ) : requests.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="h-56 text-center">
                <div className="flex flex-col items-center justify-center">
                  <FileQuestion className="h-10 w-10 text-muted-foreground/45 mb-2.5" />
                  <p className="text-sm font-semibold text-muted-foreground">No insurance requests matched search criteria.</p>
                </div>
              </TableCell>
            </TableRow>
          ) : (
            requests.map((req) => {
              const statusConf = STATUS_CONFIG[req.status];
              const displayId = req._id.substring(req._id.length - 8).toUpperCase();
              return (
                <TableRow key={req._id} className="hover:bg-muted/15 transition-colors">
                  <TableCell className="font-mono text-xs font-bold text-muted-foreground/80">
                    #{displayId}
                  </TableCell>
                  <TableCell className="text-xs">
                    <div className="font-semibold text-foreground">{req.customerName}</div>
                    <div className="text-muted-foreground font-medium">{req.customerEmail}</div>
                  </TableCell>
                  <TableCell className="text-xs">
                    <div className="font-medium text-foreground">{req.policyNumber}</div>
                    <div className="text-muted-foreground text-[10px] uppercase font-bold">{req.policyType}</div>
                  </TableCell>
                  <TableCell className="text-xs font-medium">
                    {formatCurrency(req.premiumAmount)}
                  </TableCell>
                  <TableCell className="text-xs font-semibold text-foreground">
                    {formatCurrency(req.coverageAmount)}
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {formatDate(req.createdAt)}
                  </TableCell>
                  <TableCell className="text-xs">
                    <Badge 
                      variant={statusConf.variant}
                      className="font-bold text-[10px] tracking-wider uppercase px-2 py-0.5"
                    >
                      {statusConf.label}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-muted rounded-full">
                          <span className="sr-only">Open actions</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48 bg-card border-border">
                        <DropdownMenuLabel className="text-xs font-semibold uppercase text-muted-foreground tracking-wider px-2 py-1.5">
                          Verification Controls
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild className="focus:bg-muted focus:text-foreground">
                          <Link href={ROUTES.INSURANCE_DETAIL(req._id)} className="flex items-center gap-2 cursor-pointer text-xs font-medium">
                            <Eye className="h-3.5 w-3.5" />
                            View claim details
                          </Link>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
}
