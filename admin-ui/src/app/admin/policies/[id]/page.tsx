'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { PolicyForm } from '@/features/policies';
import { usePolicyDetail, useUpdatePolicy } from '@/hooks/usePolicies';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { ROUTES } from '@/constants';
import { ShieldAlert, FileWarning } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function EditPolicyPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const { data: policy, isLoading, error } = usePolicyDetail(id);
  const updateMutation = useUpdatePolicy();

  const handleFormSubmit = async (policyData: any) => {
    try {
      await updateMutation.mutateAsync({ id, policyData });
      toast.success(`Policy Plan '${policy?.policyNumber}' updated successfully.`);
      router.push(ROUTES.POLICIES);
    } catch (err: any) {
      toast.error(err.message || 'Failed to update policy plan.');
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-44" />
        <Skeleton className="h-[450px] max-w-2xl" />
      </div>
    );
  }

  if (error || !policy) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] border border-dashed rounded-2xl">
        <FileWarning className="h-12 w-12 text-rose-500/50 mb-3" />
        <h2 className="text-lg font-bold">Policy Plan Not Found</h2>
        <p className="text-xs text-muted-foreground mt-1 mb-4">
          The requested insurance policy ID is invalid or does not exist.
        </p>
        <Button asChild variant="outline">
          <Link href={ROUTES.POLICIES}>Back to List</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black tracking-tight text-foreground flex items-center gap-2">
          <ShieldAlert className="h-6 w-6 text-primary" />
          Edit Policy Plan: {policy.policyNumber}
        </h1>
        <p className="text-xs text-muted-foreground font-medium mt-1">
          Modify specific limits, premiums, descriptions, or status flags of the policy.
        </p>
      </div>

      <PolicyForm
        initialData={policy}
        onSubmit={handleFormSubmit}
        isLoading={updateMutation.isPending}
        isEditMode={true}
      />
    </div>
  );
}
