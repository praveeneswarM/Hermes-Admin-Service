import { InsuranceStatus } from '@/types';
import {
  LayoutDashboard,
  Shield,
  ClipboardList,
  FolderLock,
  LogOut,
} from 'lucide-react';

export const APP_NAME = 'Hermes Admin';

export const ROUTES = {
  HOME: '/',
  DASHBOARD: '/admin/dashboard',
  INSURANCES: '/admin/insurances',
  INSURANCE_DETAIL: (id: string) => `/admin/insurances/${id}`,
  POLICIES: '/admin/policies',
  POLICY_CREATE: '/admin/policies/create',
  POLICY_DETAIL: (id: string) => `/admin/policies/${id}`,
} as const;

export const SIDEBAR_NAV_ITEMS = [
  {
    title: 'Dashboard',
    href: ROUTES.DASHBOARD,
    icon: LayoutDashboard,
  },
  {
    title: 'Insurance Requests',
    href: ROUTES.INSURANCES,
    icon: ClipboardList,
  },
  {
    title: 'Policy Management',
    href: ROUTES.POLICIES,
    icon: Shield,
  },
];

export const STATUS_CONFIG: Record<
  InsuranceStatus,
  { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' | 'success' | 'warning' }
> = {
  [InsuranceStatus.PENDING]: { label: 'Pending', variant: 'warning' },
  [InsuranceStatus.APPROVED]: { label: 'Approved', variant: 'success' },
  [InsuranceStatus.REJECTED]: { label: 'Rejected', variant: 'destructive' },
};

export const ITEMS_PER_PAGE = 10;

export const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

export const POLICY_TYPES = [
  'Auto',
  'Home',
  'Life',
  'Health',
  'Travel',
  'Business',
  'Other',
];
