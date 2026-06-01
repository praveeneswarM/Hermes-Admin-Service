'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { PolicyTable } from '@/features/policies';
import { usePolicies } from '@/hooks/usePolicies';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { 
  ChevronLeft, 
  ChevronRight, 
  Search, 
  Plus, 
  ShieldAlert 
} from 'lucide-react';
import { ROUTES } from '@/constants';

export default function PoliciesPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [status, setStatus] = useState<string>('ALL');

  // Debounce search typing
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 400);

    return () => clearTimeout(handler);
  }, [search]);

  const queryParams = {
    page,
    limit: 10,
    status: status === 'ALL' ? undefined : status,
    search: debouncedSearch || undefined,
    sort: '-createdAt',
  };

  const { data, isLoading } = usePolicies(queryParams);

  const policies = data?.data || [];
  const pagination = data?.pagination;
  const totalPages = pagination?.totalPages || 1;

  const handlePrevPage = () => {
    if (page > 1) setPage(page - 1);
  };

  const handleNextPage = () => {
    if (page < totalPages) setPage(page + 1);
  };

  const handleStatusChange = (val: string) => {
    setStatus(val);
    setPage(1);
  };

  return (
    <div className="space-y-6">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-foreground flex items-center gap-2">
            <ShieldAlert className="h-6 w-6 text-primary" />
            Policy Management
          </h1>
          <p className="text-xs text-muted-foreground font-medium">
            Formulate, inspect, modify, or archive active insurance policies.
          </p>
        </div>
        <Button asChild className="h-10 text-xs font-bold gap-1.5 shadow-md">
          <Link href={ROUTES.POLICY_CREATE}>
            <Plus className="h-4 w-4" />
            Create Policy
          </Link>
        </Button>
      </div>

      {/* Filter and Search controls */}
      <div className="flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center bg-card border p-4 rounded-xl shadow-sm">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
          <Input
            placeholder="Search by policy number, name or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-10 border-muted bg-background/50 focus-visible:ring-primary w-full text-sm"
          />
        </div>
      </div>

      {/* Tabs Filter status */}
      <Tabs value={status} onValueChange={handleStatusChange} className="w-full">
        <TabsList className="bg-muted border border-border p-1 rounded-xl w-full sm:w-auto flex justify-start overflow-x-auto h-11">
          <TabsTrigger value="ALL" className="text-xs font-semibold px-4 h-9 tracking-wider uppercase">
            All Policies
          </TabsTrigger>
          <TabsTrigger value="ACTIVE" className="text-xs font-semibold px-4 h-9 tracking-wider uppercase">
            Active
          </TabsTrigger>
          <TabsTrigger value="INACTIVE" className="text-xs font-semibold px-4 h-9 tracking-wider uppercase">
            Inactive
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Grid List Table */}
      <PolicyTable policies={policies} isLoading={isLoading} />

      {/* Pagination component controls */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center bg-card border p-3.5 rounded-xl shadow-sm">
          <div className="text-xs font-semibold text-muted-foreground">
            Page {page} of {totalPages}
          </div>
          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrevPage}
              disabled={page === 1 || isLoading}
              className="h-9 border-muted hover:bg-muted text-xs font-bold gap-1"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleNextPage}
              disabled={page === totalPages || isLoading}
              className="h-9 border-muted hover:bg-muted text-xs font-bold gap-1"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
