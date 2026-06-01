'use client';

import React, { useState, useEffect } from 'react';
import { InsuranceTable } from '@/features/verification';
import { useInsuranceRequests } from '@/hooks/useInsuranceRequests';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { 
  ChevronLeft, 
  ChevronRight, 
  Search, 
  FileSpreadsheet 
} from 'lucide-react';

export default function InsurancesPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [status, setStatus] = useState<string>('ALL');
  const [sort, setSort] = useState<string>('-createdAt');

  // Debounce search input changes by 400ms to prevent duplicate API hits
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1); // Reset page to 1 on search string change
    }, 400);

    return () => clearTimeout(handler);
  }, [search]);

  // Hook up query variables
  const queryParams = {
    page,
    limit: 10,
    status: status === 'ALL' ? undefined : status,
    search: debouncedSearch || undefined,
    sort,
  };

  const { data, isLoading } = useInsuranceRequests(queryParams);

  const requests = data?.data || [];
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
    setPage(1); // Reset page to 1 on tab filter change
  };

  return (
    <div className="space-y-6">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-foreground flex items-center gap-2">
            <FileSpreadsheet className="h-6 w-6 text-primary" />
            Insurance Requests
          </h1>
          <p className="text-xs text-muted-foreground font-medium">
            Search, filter, and audit submitted client policies applications.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar Controls Grid */}
      <div className="flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center bg-card border p-4 rounded-xl shadow-sm">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
          <Input
            placeholder="Search by customer name, email or policy number..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-10 border-muted bg-background/50 focus-visible:ring-primary w-full text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Sorting */}
          <div className="w-[180px]">
            <Select value={sort} onValueChange={(val) => { setSort(val); setPage(1); }}>
              <SelectTrigger className="h-10 border-muted bg-background/50 text-xs font-semibold">
                <SelectValue placeholder="Sort order" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="-createdAt" className="text-xs font-medium focus:bg-muted">Newest First</SelectItem>
                <SelectItem value="createdAt" className="text-xs font-medium focus:bg-muted">Oldest First</SelectItem>
                <SelectItem value="coverageAmount" className="text-xs font-medium focus:bg-muted">Coverage: Low to High</SelectItem>
                <SelectItem value="-coverageAmount" className="text-xs font-medium focus:bg-muted">Coverage: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Tabs list statuses filter */}
      <Tabs value={status} onValueChange={handleStatusChange} className="w-full">
        <TabsList className="bg-muted border border-border p-1 rounded-xl w-full sm:w-auto flex justify-start overflow-x-auto h-11">
          <TabsTrigger value="ALL" className="text-xs font-semibold px-4 h-9 tracking-wider uppercase">
            All Applications
          </TabsTrigger>
          <TabsTrigger value="PENDING" className="text-xs font-semibold px-4 h-9 tracking-wider uppercase">
            Pending
          </TabsTrigger>
          <TabsTrigger value="APPROVED" className="text-xs font-semibold px-4 h-9 tracking-wider uppercase">
            Approved
          </TabsTrigger>
          <TabsTrigger value="REJECTED" className="text-xs font-semibold px-4 h-9 tracking-wider uppercase">
            Rejected
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Main requests tables list grid */}
      <InsuranceTable requests={requests} isLoading={isLoading} />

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
