import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { 
  DashboardStats, 
  AnalyticsDataPoint, 
  InsuranceRequest, 
  PaginatedResponse, 
  InsuranceListParams 
} from '@/types';

// Fetch Dashboard Aggregated Totals
export function useDashboardStats() {
  return useQuery<DashboardStats>({
    queryKey: ['dashboard-stats'],
    queryFn: async () => {
      const { data } = await api.get('/admin/dashboard/stats');
      return data;
    },
  });
}

// Fetch Monthly Trends Analytics
export function useDashboardAnalytics() {
  return useQuery<AnalyticsDataPoint[]>({
    queryKey: ['dashboard-analytics'],
    queryFn: async () => {
      const { data } = await api.get('/admin/dashboard/analytics');
      return data;
    },
  });
}

// Fetch Insurance Requests (Filterable, Paginated, Searchable)
export function useInsuranceRequests(params: InsuranceListParams) {
  return useQuery<PaginatedResponse<InsuranceRequest>>({
    queryKey: ['insurance-requests', params],
    queryFn: async () => {
      const { data } = await api.get('/admin/insurances', { params });
      return data;
    },
  });
}

// Fetch Claim Request Details by ID
export function useInsuranceDetail(id: string) {
  return useQuery<InsuranceRequest>({
    queryKey: ['insurance-detail', id],
    queryFn: async () => {
      const { data } = await api.get(`/admin/insurances/${id}`);
      return data;
    },
    enabled: !!id,
  });
}

// Approve Insurance Application Mutation
export function useApproveInsurance() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, remarks }: { id: string; remarks?: string }) => {
      const { data } = await api.post(`/admin/insurances/${id}/approve`, { remarks });
      return data;
    },
    onSuccess: (data, variables) => {
      // Invalidate dashboard stats and detailed cache to trigger update syncs
      queryClient.invalidateQueries({ queryKey: ['dashboard-stats'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard-analytics'] });
      queryClient.invalidateQueries({ queryKey: ['insurance-requests'] });
      queryClient.invalidateQueries({ queryKey: ['insurance-detail', variables.id] });
    },
  });
}

// Reject Insurance Application Mutation
export function useRejectInsurance() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, remarks }: { id: string; remarks: string }) => {
      const { data } = await api.post(`/admin/insurances/${id}/reject`, { remarks });
      return data;
    },
    onSuccess: (data, variables) => {
      // Invalidate caches
      queryClient.invalidateQueries({ queryKey: ['dashboard-stats'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard-analytics'] });
      queryClient.invalidateQueries({ queryKey: ['insurance-requests'] });
      queryClient.invalidateQueries({ queryKey: ['insurance-detail', variables.id] });
    },
  });
}
