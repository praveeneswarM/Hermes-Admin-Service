'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { PolicyForm } from '@/features/policies';
import { useCreatePolicy } from '@/hooks/usePolicies';
import { toast } from 'sonner';
import { ROUTES } from '@/constants';

export default function CreatePolicyPage() {
  const router = useRouter();
  const createMutation = useCreatePolicy();

  const handleFormSubmit = async (policyData: any) => {
    try {
      await createMutation.mutateAsync(policyData);
      toast.success(`Policy Plan '${policyData.policyNumber}' created successfully.`);
      router.push(ROUTES.POLICIES);
    } catch (err: any) {
      toast.error(err.message || 'Failed to create policy. Please confirm details.');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black tracking-tight text-foreground">
          Define New Policy
        </h1>
        <p className="text-xs text-muted-foreground font-medium mt-1">
          Publish a new insurance plan ready to bind for client submissions.
        </p>
      </div>

      <PolicyForm 
        onSubmit={handleFormSubmit} 
        isLoading={createMutation.isPending} 
      />
    </div>
  );
}
