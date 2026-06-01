'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  useInsuranceDetail, 
  useApproveInsurance, 
  useRejectInsurance 
} from '@/hooks/useInsuranceRequests';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  ApproveDialog, 
  RejectDialog, 
  PdfViewer 
} from '@/features/verification';
import { STATUS_CONFIG, ROUTES } from '@/constants';
import { formatCurrency, formatDate } from '@/lib/utils';
import { 
  ArrowLeft, 
  User, 
  ShieldCheck, 
  FileText, 
  Check, 
  X, 
  Calendar 
} from 'lucide-react';
import { toast } from 'sonner';

export default function InsuranceDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const { data: request, isLoading, error } = useInsuranceDetail(id);
  const approveMutation = useApproveInsurance();
  const rejectMutation = useRejectInsurance(); // Wait, let's make sure we use useRejectInsurance here!
  
  const [approveOpen, setApproveOpen] = useState(false);
  const [rejectOpen, setRejectOpen] = useState(false);

  const handleApproveConfirm = async (remarks?: string) => {
    try {
      await approveMutation.mutateAsync({ id, remarks });
      toast.success('Insurance request approved successfully.');
      setApproveOpen(false);
    } catch (err: any) {
      toast.error(err.message || 'Failed to approve request.');
    }
  };

  const handleRejectConfirm = async (remarks: string) => {
    try {
      await rejectMutation.mutateAsync({ id, remarks });
      toast.success('Insurance request rejected successfully.');
      setRejectOpen(false);
    } catch (err: any) {
      toast.error(err.message || 'Failed to reject request.');
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-44" />
        <div className="grid gap-6 lg:grid-cols-2">
          <Skeleton className="h-[450px] w-full" />
          <Skeleton className="h-[450px] w-full" />
        </div>
      </div>
    );
  }

  if (error || !request) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] border border-dashed rounded-2xl">
        <FileText className="h-12 w-12 text-rose-500/50 mb-3" />
        <h2 className="text-lg font-bold">Claim Request Not Found</h2>
        <p className="text-xs text-muted-foreground mt-1 mb-4">
          The requested insurance claim ID is invalid or does not exist.
        </p>
        <Button asChild variant="outline">
          <Link href={ROUTES.INSURANCES}>Back to List</Link>
        </Button>
      </div>
    );
  }

  const statusConf = STATUS_CONFIG[request.status];

  return (
    <div className="space-y-6">
      {/* Detail header toolbar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" asChild className="h-9 w-9 border-muted rounded-full">
            <Link href={ROUTES.INSURANCES}>
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-xl font-black text-foreground">
              Review Claim: {request.policyNumber}
            </h1>
            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">
              ID: {request._id}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Badge 
            variant={statusConf.variant}
            className="font-bold text-xs tracking-wider uppercase px-3 py-1 rounded-full border shadow-sm"
          >
            {statusConf.label}
          </Badge>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left column: Claim info */}
        <div className="space-y-6">
          {/* Customer Profile Card */}
          <Card className="border border-border bg-card shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader className="flex flex-row items-center gap-2.5 pb-2.5 space-y-0">
              <div className="rounded-lg bg-blue-500/10 p-2 text-blue-500 border border-blue-500/20">
                <User className="h-4 w-4" />
              </div>
              <CardTitle className="text-sm font-bold tracking-wide uppercase">Customer Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-3 gap-2">
                <span className="text-xs font-semibold text-muted-foreground">Full Name:</span>
                <span className="text-xs font-bold text-foreground col-span-2">{request.customerName}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="text-xs font-semibold text-muted-foreground">Email:</span>
                <span className="text-xs font-medium text-foreground col-span-2">{request.customerEmail}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="text-xs font-semibold text-muted-foreground">Address:</span>
                <span className="text-xs font-medium text-foreground col-span-2 leading-relaxed">
                  {request.customerAddress}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1 border-t">
                <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  Apply Date:
                </span>
                <span className="text-xs font-medium text-foreground col-span-2 flex items-center">
                  {formatDate(request.createdAt)}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Policy Information Card */}
          <Card className="border border-border bg-card shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader className="flex flex-row items-center gap-2.5 pb-2.5 space-y-0">
              <div className="rounded-lg bg-primary/10 p-2 text-primary border border-primary/20">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <CardTitle className="text-sm font-bold tracking-wide uppercase">Insurance Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-3 gap-2">
                <span className="text-xs font-semibold text-muted-foreground">Policy Type:</span>
                <span className="text-xs font-bold text-foreground col-span-2 uppercase">{request.policyType}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="text-xs font-semibold text-muted-foreground">Policy Number:</span>
                <span className="text-xs font-mono font-bold text-foreground col-span-2">{request.policyNumber}</span>
              </div>
              <Separator />
              <div className="grid grid-cols-3 gap-2">
                <span className="text-xs font-semibold text-muted-foreground">Coverage Amount:</span>
                <span className="text-sm font-extrabold text-foreground col-span-2">
                  {formatCurrency(request.coverageAmount)}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="text-xs font-semibold text-muted-foreground">Premium Cost:</span>
                <span className="text-sm font-bold text-foreground col-span-2 text-primary">
                  {formatCurrency(request.premiumAmount)} / month
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Decision Results or Verification Action Buttons */}
          {request.status === 'PENDING' ? (
            <Card className="border border-border bg-slate-950/20 shadow-sm p-4 flex gap-3">
              <Button
                onClick={() => setApproveOpen(true)}
                className="flex-1 font-bold text-xs h-11 bg-emerald-600 hover:bg-emerald-700 text-white border border-emerald-700 shadow-md shadow-emerald-950/20 gap-1.5"
              >
                <Check className="h-4 w-4" />
                Approve Request
              </Button>
              <Button
                onClick={() => setRejectOpen(true)}
                variant="destructive"
                className="flex-1 font-bold text-xs h-11 bg-rose-600 hover:bg-rose-700 text-white border border-rose-700 shadow-md shadow-rose-950/20 gap-1.5"
              >
                <X className="h-4 w-4" />
                Reject Request
              </Button>
            </Card>
          ) : (
            <Card className="border border-border bg-slate-900/35 shadow-sm p-5 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Decision Summary</h3>
              <Separator />
              {request.status === 'APPROVED' && (
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold text-emerald-500 uppercase tracking-wide">Approval Remarks:</div>
                  <p className="text-xs leading-relaxed text-foreground font-medium bg-background/50 border p-3 rounded-lg">
                    {request.adminRemarks || 'Approved by system administrator.'}
                  </p>
                </div>
              )}
              {request.status === 'REJECTED' && (
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold text-rose-500 uppercase tracking-wide">Rejection Reason:</div>
                  <p className="text-xs leading-relaxed text-foreground font-medium bg-background/50 border p-3 rounded-lg">
                    {request.rejectionReason || 'No specific reason provided.'}
                  </p>
                </div>
              )}
            </Card>
          )}
        </div>

        {/* Right column: Document view */}
        <div className="h-full">
          <PdfViewer pdfUrl={request.pdfUrl} blobName={request.blobName} />
        </div>
      </div>

      {/* Decision confirmation modals */}
      <ApproveDialog
        open={approveOpen}
        onOpenChange={setApproveOpen}
        onConfirm={handleApproveConfirm}
        isLoading={approveMutation.isPending}
      />
      <RejectDialog
        open={rejectOpen}
        onOpenChange={setRejectOpen}
        onConfirm={handleRejectConfirm}
        isLoading={rejectMutation.isPending}
      />
    </div>
  );
}
