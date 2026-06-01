import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { 
  Policy, 
  PolicyListParams, 
  PaginatedResponse 
} from '@/types';

// Fetch Policies (Filterable, Paginated, Searchable)
export function usePolicies(params: PolicyListParams) {
  return useQuery<PaginatedResponse<Policy>>({
    queryKey: ['policies', params],
    queryFn: async () => {
      const { data } = await api.get('/policies', { params });
      return data;
    },
  });
}

// Fetch Policy Details by ID
export function usePolicyDetail(id: string) {
  return useQuery<Policy>({
    queryKey: ['policy-detail', id],
    queryFn: async () => {
      const { data } = await api.get(`/policies/${id}`);
      return data;
    },
    enabled: !!id,
  });
}

// Create Policy Mutation
export function useCreatePolicy() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (policyData: Partial<Policy>) => {
      const { data } = await api.post('/policies', policyData);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['policies'] });
    },
  });
}

// Update Policy Mutation
export function useUpdatePolicy() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, policyData }: { id: string; policyData: Partial<Policy> }) => {
      const { data } = await api.put(`/policies/${id}`, policyData);
      return data;
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['policies'] });
      queryClient.invalidateQueries({ queryKey: ['policy-detail', variables.id] });
    },
  });
}

// Delete Policy Mutation
export function useDeletePolicy() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { data } = await api.delete(`/policies/${id}`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['policies'] });
    },
  });
}
