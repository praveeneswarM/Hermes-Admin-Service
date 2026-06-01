'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Policy, PolicyStatus } from '@/types';
import { POLICY_TYPES } from '@/constants';
import { Loader2, ShieldCheck, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { ROUTES } from '@/constants';

interface PolicyFormProps {
  initialData?: Partial<Policy>;
  onSubmit: (data: Partial<Policy>) => void;
  isLoading: boolean;
  isEditMode?: boolean;
}

export function PolicyForm({ initialData, onSubmit, isLoading, isEditMode = false }: PolicyFormProps) {
  const [policyNumber, setPolicyNumber] = useState('');
  const [policyName, setPolicyName] = useState('');
  const [policyType, setPolicyType] = useState('Auto');
  const [coverageAmount, setCoverageAmount] = useState('');
  const [premiumAmount, setPremiumAmount] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<PolicyStatus>(PolicyStatus.ACTIVE);

  // Sync initialData when loaded (specifically for Edit Mode)
  useEffect(() => {
    if (initialData) {
      setPolicyNumber(initialData.policyNumber || '');
      setPolicyName(initialData.policyName || '');
      setPolicyType(initialData.policyType || 'Auto');
      setCoverageAmount(initialData.coverageAmount?.toString() || '');
      setPremiumAmount(initialData.premiumAmount?.toString() || '');
      setDescription(initialData.description || '');
      setStatus(initialData.status || PolicyStatus.ACTIVE);
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!policyNumber || !policyName || !policyType || !coverageAmount || !premiumAmount || !description) return;

    onSubmit({
      policyNumber,
      policyName,
      policyType,
      coverageAmount: parseFloat(coverageAmount),
      premiumAmount: parseFloat(premiumAmount),
      description,
      status
    });
  };

  const isFormInvalid = 
    policyNumber.trim().length < 3 ||
    policyName.trim().length < 3 ||
    description.trim().length < 10 ||
    isNaN(parseFloat(coverageAmount)) || parseFloat(coverageAmount) <= 0 ||
    isNaN(parseFloat(premiumAmount)) || parseFloat(premiumAmount) <= 0;

  return (
    <Card className="max-w-2xl border border-border bg-card shadow-md">
      <CardHeader className="flex flex-row items-center justify-between pb-3 border-b space-y-0 bg-muted/20">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-primary" />
          <CardTitle className="text-sm font-bold uppercase tracking-wider">
            {isEditMode ? 'Modify Policy Plan' : 'Define New Policy'}
          </CardTitle>
        </div>
        <Button variant="outline" size="sm" asChild className="h-8 border-muted text-xs font-semibold">
          <Link href={ROUTES.POLICIES} className="flex items-center gap-1">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to List
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Policy Number */}
            <div className="space-y-2">
              <Label htmlFor="policyNumber" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Policy Number Identifier
              </Label>
              <Input
                id="policyNumber"
                placeholder="e.g. POL-10002"
                required
                value={policyNumber}
                onChange={(e) => setPolicyNumber(e.target.value.toUpperCase())}
                className="bg-background/50 focus-visible:ring-primary border-muted"
                disabled={isLoading || (isEditMode && initialData?.policyNumber !== undefined)} // Block edit of policy number on edit mode to preserve references
              />
            </div>

            {/* Policy Name */}
            <div className="space-y-2">
              <Label htmlFor="policyName" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Policy Name
              </Label>
              <Input
                id="policyName"
                placeholder="e.g. Gold Vehicle Protector"
                required
                value={policyName}
                onChange={(e) => setPolicyName(e.target.value)}
                className="bg-background/50 focus-visible:ring-primary border-muted"
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Policy Type */}
            <div className="space-y-2">
              <Label htmlFor="policyType" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Category Type
              </Label>
              <Select value={policyType} onValueChange={setPolicyType} disabled={isLoading}>
                <SelectTrigger className="bg-background/50 border-muted text-xs font-medium">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {POLICY_TYPES.map((type) => (
                    <SelectItem key={type} value={type} className="text-xs font-medium focus:bg-muted">
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Coverage Amount */}
            <div className="space-y-2">
              <Label htmlFor="coverageAmount" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Coverage Amount ($)
              </Label>
              <Input
                id="coverageAmount"
                type="number"
                placeholder="e.g. 150000"
                min="1"
                required
                value={coverageAmount}
                onChange={(e) => setCoverageAmount(e.target.value)}
                className="bg-background/50 focus-visible:ring-primary border-muted font-mono"
                disabled={isLoading}
              />
            </div>

            {/* Premium Amount */}
            <div className="space-y-2">
              <Label htmlFor="premiumAmount" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Monthly Premium ($)
              </Label>
              <Input
                id="premiumAmount"
                type="number"
                placeholder="e.g. 120"
                min="1"
                required
                value={premiumAmount}
                onChange={(e) => setPremiumAmount(e.target.value)}
                className="bg-background/50 focus-visible:ring-primary border-muted font-mono"
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Status (ACTIVE / INACTIVE) */}
          <div className="space-y-2">
            <Label htmlFor="status" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Policy Plan Status
            </Label>
            <Select 
              value={status} 
              onValueChange={(val) => setStatus(val as PolicyStatus)} 
              disabled={isLoading}
            >
              <SelectTrigger className="bg-background/50 border-muted text-xs font-medium w-[200px]">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value={PolicyStatus.ACTIVE} className="text-xs font-medium focus:bg-muted">
                  ACTIVE (Ready to bind)
                </SelectItem>
                <SelectItem value={PolicyStatus.INACTIVE} className="text-xs font-medium focus:bg-muted">
                  INACTIVE (Disallowed)
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex justify-between">
              <span>Full Description</span>
              <span className="text-[10px] text-muted-foreground font-semibold lowercase">
                Min 10 characters
              </span>
            </Label>
            <Textarea
              id="description"
              placeholder="Provide a thorough overview detailing policy thresholds, target audience, exclusions, and unique cover parameters..."
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="resize-none h-28 bg-background/50 focus-visible:ring-primary border-muted text-xs leading-relaxed"
              disabled={isLoading}
            />
          </div>

          {/* Submit */}
          <Button
            type="submit"
            disabled={isLoading || isFormInvalid}
            className="w-full font-bold h-11 shadow-md hover:shadow-primary/10 tracking-wide uppercase text-xs pt-1"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving Policy Details...
              </>
            ) : (
              isEditMode ? 'Save Modifications' : 'Create Policy Plan'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
