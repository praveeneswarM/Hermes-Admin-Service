'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
} from '@/components/ui/alert-dialog';
import { ROUTES } from '@/constants';
import { formatCurrency } from '@/lib/utils';
import { Policy } from '@/types';
import { MoreHorizontal, Edit, Trash2, Shield, FolderOpen, FileText } from 'lucide-react';
import { useDeletePolicy } from '@/hooks/usePolicies';
import { toast } from 'sonner';

interface PolicyTableProps {
  policies: Policy[];
  isLoading: boolean;
}

export function PolicyTable({ policies, isLoading }: PolicyTableProps) {
  const deleteMutation = useDeletePolicy();
  const [deleteTarget, setDeleteTarget] = useState<Policy | null>(null);

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      await deleteMutation.mutateAsync(deleteTarget._id);
      toast.success(`Policy '${deleteTarget.policyNumber}' deleted successfully.`);
      setDeleteTarget(null);
    } catch (err: any) {
      toast.error(err.message || 'Failed to delete policy.');
    }
  };

  return (
    <>
      <div className="relative overflow-x-auto rounded-xl border border-border bg-card shadow-sm">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">Policy Number</TableHead>
              <TableHead className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">Policy Name</TableHead>
              <TableHead className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">Policy Type</TableHead>
              <TableHead className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">Coverage Amount</TableHead>
              <TableHead className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">Premium Amount</TableHead>
              <TableHead className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">Status</TableHead>
              <TableHead className="text-right font-semibold text-xs text-muted-foreground uppercase tracking-wider">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array(6).fill(null).map((_, idx) => (
                <TableRow key={idx}>
                  <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-36" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-16" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-16" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-14" /></TableCell>
                  <TableCell className="text-right"><Skeleton className="h-8 w-8 rounded-full ml-auto" /></TableCell>
                </TableRow>
              ))
            ) : policies.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-56 text-center">
                  <div className="flex flex-col items-center justify-center">
                    <Shield className="h-10 w-10 text-muted-foreground/45 mb-2.5" />
                    <p className="text-sm font-semibold text-muted-foreground">No insurance policies found.</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              policies.map((policy) => {
                const isActive = policy.status === 'ACTIVE';
                return (
                  <TableRow key={policy._id} className="hover:bg-muted/15 transition-colors">
                    <TableCell className="font-mono text-xs font-bold text-foreground">
                      {policy.policyNumber}
                    </TableCell>
                    <TableCell className="text-xs font-semibold text-foreground">
                      {policy.policyName}
                    </TableCell>
                    <TableCell className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                      {policy.policyType}
                    </TableCell>
                    <TableCell className="text-xs font-bold text-foreground">
                      {formatCurrency(policy.coverageAmount)}
                    </TableCell>
                    <TableCell className="text-xs font-semibold text-primary">
                      {formatCurrency(policy.premiumAmount)} / mo
                    </TableCell>
                    <TableCell className="text-xs">
                      <Badge 
                        variant={isActive ? 'success' : 'secondary'}
                        className="font-bold text-[10px] tracking-wider uppercase px-2 py-0.5"
                      >
                        {policy.status}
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
                            Policy Controls
                          </DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem asChild className="focus:bg-muted focus:text-foreground">
                            <Link href={ROUTES.POLICY_DETAIL(policy._id)} className="flex items-center gap-2 cursor-pointer text-xs font-medium">
                              <Edit className="h-3.5 w-3.5 text-primary" />
                              Edit policy details
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => setDeleteTarget(policy)}
                            className="text-rose-500 focus:text-rose-400 focus:bg-rose-950/20 cursor-pointer text-xs font-medium gap-2"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Delete Policy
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

      {/* Delete confirmation modal */}
      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent className="bg-card border-border shadow-xl sm:max-w-[440px]">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-lg font-bold text-rose-500 flex items-center gap-2">
              <Trash2 className="h-5 w-5" />
              Confirm Policy Deletion
            </AlertDialogTitle>
            <AlertDialogDescription className="text-xs text-muted-foreground leading-relaxed pt-1">
              Warning: Deleting the policy **{deleteTarget?.policyNumber} ({deleteTarget?.policyName})** is permanent and irreversible. Other services (e.g., Customer Service) will no longer be able to reference this policy.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2 sm:gap-0 pt-2 border-t mt-4">
            <AlertDialogCancel asChild>
              <Button variant="outline" className="border-muted hover:bg-muted font-semibold text-xs">
                Cancel
              </Button>
            </AlertDialogCancel>
            <AlertDialogAction asChild>
              <Button 
                variant="destructive"
                onClick={handleDeleteConfirm}
                disabled={deleteMutation.isPending}
                className="bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs"
              >
                Delete Policy
              </Button>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
