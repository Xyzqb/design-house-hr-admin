// TypeScript types for HR CRM Application

export interface User {
  id: string;
  username: string;
  name: string;
  role: 'Super Admin' | 'Admin' | 'HR Manager' | 'Employee' | 'recruiter' | 'admin' | 'hr_manager';
  avatar?: string;
  status?: 'active' | 'inactive';
  mobile?: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  isOtpVerified: boolean;
}

export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  position: string;
  department: string;
  currentStep: number;
  status: CandidateStatus;
  createdAt: string;
  updatedAt: string;
}

export type CandidateStatus = 'pending' | 'in-progress' | 'completed' | 'rejected';

export interface Employee {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  joiningDate: string;
  status: 'active' | 'inactive' | 'on-leave';
  createdAt: string;
  updatedAt: string;
}

export interface HiringStep {
  id: number;
  name: string;
  shortName: string;
  icon: string;
  path: string;
}

export interface StepRecord {
  id: string;
  candidateId: string;
  candidateName: string;
  stepId: number;
  status: CandidateStatus;
  data: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardStats {
  totalEmployees: number;
  totalCandidates: number;
  hiringInProgress: number;
  selectedCandidates: number;
  rejectedCandidates: number;
}

export interface TableColumn<T> {
  key: keyof T | string;
  label: string;
  render?: (value: unknown, row: T) => React.ReactNode;
  sortable?: boolean;
  width?: string;
}

export interface PaginationState {
  page: number;
  pageSize: number;
  total: number;
}
