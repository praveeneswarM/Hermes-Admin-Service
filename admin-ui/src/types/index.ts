export enum InsuranceStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export interface User {
  id: string;
  email: string;
  role: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

export interface InsuranceRequest {
  _id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerAddress: string;
  policyNumber: string;
  policyType: string;
  coverageAmount: number;
  premiumAmount: number;
  pdfUrl?: string;
  status: InsuranceStatus;
  adminRemarks?: string;
  rejectionReason?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface DashboardStats {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
}

export interface AnalyticsDataPoint {
  year: number;
  month: number;
  total: number;
  approved: number;
  rejected: number;
}

export interface InsuranceListParams {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
  sort?: string;
}

export interface ApproveRequestBody {
  remarks?: string;
}

export interface RejectRequestBody {
  remarks: string;
}

export interface ApiError {
  status: number;
  errorCode: string;
  message: string;
  details?: string;
}

export enum PolicyStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE'
}

export interface Policy {
  _id: string;
  policyNumber: string;
  policyName: string;
  policyType: string;
  coverageAmount: number;
  premiumAmount: number;
  description: string;
  status: PolicyStatus;
  createdAt: string;
  updatedAt: string;
}

export interface PolicyListParams {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
  sort?: string;
}
