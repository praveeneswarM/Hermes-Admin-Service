'use client';

import React, { useState, useEffect } from 'react';
import { 
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2, AlertTriangle } from 'lucide-react';

interface RejectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (remarks: string) => void;
  isLoading: boolean;
}

export function RejectDialog({ open, onOpenChange, onConfirm, isLoading }: RejectDialogProps) {
  const [remarks, setRemarks] = useState('');

  // Clear input when dialog transitions to closed state
  useEffect(() => {
    if (!open) {
      setRemarks('');
    }
  }, [open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (remarks.trim().length < 5) return;
    onConfirm(remarks);
  };

  const isInvalid = remarks.trim().length < 5;

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="sm:max-w-[460px] bg-card border-border shadow-xl">
        <AlertDialogHeader className="space-y-1.5">
          <div className="flex items-center gap-2 text-rose-500 mb-0.5">
            <AlertTriangle className="h-5 w-5" />
            <AlertDialogTitle className="text-xl font-bold tracking-tight">Reject Insurance Request</AlertDialogTitle>
          </div>
          <AlertDialogDescription className="text-xs text-muted-foreground">
            Warning: This action is irreversible. Rejecting the policy request will mark the application as Denied and require a mandatory administrative reason.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-1">
          <div className="space-y-2">
            <Label htmlFor="reject-remarks" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex justify-between">
              <span>Rejection Reason (Mandatory)</span>
              <span className="text-[10px] text-rose-500 font-bold lowercase">
                {isInvalid ? 'Min 5 characters required' : 'Valid reason'}
              </span>
            </Label>
            <Textarea
              id="reject-remarks"
              placeholder="Provide a specific justification (e.g., Driver logs did not match uploaded utility validation document.)"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              className="resize-none h-24 bg-background/50 focus-visible:ring-destructive border-muted"
              disabled={isLoading}
              required
            />
          </div>
          <AlertDialogFooter className="gap-2 sm:gap-0 pt-2 border-t mt-4">
            <AlertDialogCancel asChild>
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={isLoading}
                className="border-muted hover:bg-muted font-semibold text-xs"
              >
                Cancel
              </Button>
            </AlertDialogCancel>
            <Button
              type="submit"
              variant="destructive"
              disabled={isLoading || isInvalid}
              className="font-semibold text-xs bg-rose-600 hover:bg-rose-700 text-white border border-rose-700 shadow-md shadow-rose-900/10"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                  Rejecting...
                </>
              ) : (
                'Confirm Rejection'
              )}
            </Button>
          </AlertDialogFooter>
        </form>
      </AlertDialogContent>
    </AlertDialog>
  );
}
