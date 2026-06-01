'use client';

import React, { useState, useEffect } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription, 
  DialogFooter 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';

interface ApproveDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (remarks?: string) => void;
  isLoading: boolean;
}

export function ApproveDialog({ open, onOpenChange, onConfirm, isLoading }: ApproveDialogProps) {
  const [remarks, setRemarks] = useState('');

  // Clear input when dialog state transitions to closed
  useEffect(() => {
    if (!open) {
      setRemarks('');
    }
  }, [open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm(remarks);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[460px] bg-card border-border shadow-xl">
        <DialogHeader className="space-y-1.5">
          <DialogTitle className="text-xl font-bold tracking-tight">Approve Insurance Request</DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            Confirming this request will mark the policy application as Approved and transition the contract state to Active.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="remarks" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Administrative Remarks (Optional)
            </Label>
            <Textarea
              id="remarks"
              placeholder="e.g., Application documents verified. Driver records confirm requirements."
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              className="resize-none h-24 bg-background/50 focus-visible:ring-primary border-muted"
              disabled={isLoading}
            />
          </div>
          <DialogFooter className="gap-2 sm:gap-0 pt-2 border-t mt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isLoading}
              className="border-muted hover:bg-muted font-semibold text-xs"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="font-semibold text-xs bg-emerald-600 hover:bg-emerald-700 text-white border border-emerald-700 shadow-md shadow-emerald-900/10"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                  Approving...
                </>
              ) : (
                'Confirm Approval'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
