import { HiringStep } from '@/types';

export const HIRING_STEPS: HiringStep[] = [
  { id: 1, name: 'Application Form', shortName: 'Application', icon: 'FileText', path: '/hiring/step-1' },
  { id: 2, name: 'Interview Evaluation', shortName: 'Interview', icon: 'Users', path: '/hiring/step-2' },
  { id: 3, name: 'Selection Approval', shortName: 'Selection', icon: 'CheckSquare', path: '/hiring/step-3' },
  { id: 4, name: 'CTC Breakup', shortName: 'CTC', icon: 'Calculator', path: '/hiring/step-4' },
  { id: 5, name: 'Letter of Intent (LOI)', shortName: 'LOI', icon: 'FileSignature', path: '/hiring/step-5' },
  { id: 6, name: 'Joining Confirmation', shortName: 'Joining', icon: 'UserCheck', path: '/hiring/step-6' },
  { id: 7, name: 'Document Checklist', shortName: 'Documents', icon: 'ClipboardList', path: '/hiring/step-7' },
  { id: 8, name: 'BGV Request Form', shortName: 'BGV Request', icon: 'Shield', path: '/hiring/step-8' },
  { id: 9, name: 'Employee Joining Form', shortName: 'Joining Form', icon: 'UserPlus', path: '/hiring/step-9' },
  { id: 10, name: 'Nomination Form', shortName: 'Nomination', icon: 'Users2', path: '/hiring/step-10' },
  { id: 11, name: 'Bank & Payroll Details', shortName: 'Bank Details', icon: 'CreditCard', path: '/hiring/step-11' },
  { id: 12, name: 'Emergency Contact Details', shortName: 'Emergency', icon: 'Phone', path: '/hiring/step-12' },
  { id: 13, name: 'Offer Letter', shortName: 'Offer', icon: 'Mail', path: '/hiring/step-13' },
  { id: 14, name: 'NDA', shortName: 'NDA', icon: 'Lock', path: '/hiring/step-14' },
  { id: 15, name: 'IT Policy Acceptance', shortName: 'IT Policy', icon: 'Monitor', path: '/hiring/step-15' },
  { id: 16, name: 'Code of Conduct', shortName: 'Conduct', icon: 'BookOpen', path: '/hiring/step-16' },
  { id: 17, name: 'Appointment Letter', shortName: 'Appointment', icon: 'Award', path: '/hiring/step-17' },
  { id: 18, name: 'IT Assets & Access', shortName: 'IT Assets', icon: 'Laptop', path: '/hiring/step-18' },
  { id: 19, name: 'Engagement Confirmation', shortName: 'Engagement', icon: 'Handshake', path: '/hiring/step-19' },
  { id: 20, name: 'Induction Form', shortName: 'Induction', icon: 'GraduationCap', path: '/hiring/step-20' },
  { id: 21, name: 'Team Introduction', shortName: 'Team Intro', icon: 'Users', path: '/hiring/step-21' },
  { id: 22, name: 'Probation Review', shortName: 'Probation', icon: 'ClipboardCheck', path: '/hiring/step-22' },
  { id: 23, name: 'Performance Evaluation', shortName: 'Performance', icon: 'TrendingUp', path: '/hiring/step-23' },
];

export const COMPANY_NAME = 'HR Management System';
export const COMPANY_SHORT_NAME = 'HRMS';

export const STATUS_OPTIONS = [
  { value: 'pending', label: 'Pending' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
  { value: 'rejected', label: 'Rejected' },
];

export const DEPARTMENTS = [
  'Engineering',
  'Human Resources',
  'Finance',
  'Marketing',
  'Sales',
  'Operations',
  'Legal',
  'Administration',
];

export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];
