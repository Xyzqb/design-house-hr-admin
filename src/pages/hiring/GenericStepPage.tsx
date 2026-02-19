import { useState } from 'react';
import { Search, FileText } from 'lucide-react';
import { PrintButton } from '@/components/common/PrintButton';
import { PrintHeader } from '@/components/common/PrintHeader';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTable, StatusBadge } from '@/components/common/DataTable';
import { CandidateStatus, StepRecord } from '@/types';

interface GenericStepPageProps {
  stepNumber: number;
  stepName: string;
  description: string;
}

// Mock data generator
const generateMockRecords = (stepId: number): StepRecord[] => [
  {
    id: '1',
    candidateId: 'C001',
    candidateName: 'John Smith',
    stepId,
    status: 'completed',
    data: {},
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
  },
  {
    id: '2',
    candidateId: 'C002',
    candidateName: 'Sarah Johnson',
    stepId,
    status: 'in-progress',
    data: {},
    createdAt: '2024-01-16',
    updatedAt: '2024-01-16',
  },
  {
    id: '3',
    candidateId: 'C003',
    candidateName: 'Michael Brown',
    stepId,
    status: 'pending',
    data: {},
    createdAt: '2024-01-17',
    updatedAt: '2024-01-17',
  },
];

// Step 1 Application Form Component
function Step1ApplicationFormContent() {
  const [formData, setFormData] = useState({
    candidateName: '',
    department: '',
    position: '',
    contactNo: '',
    emailId: '',
    interviewDate: '',
    interviewMode: 'In-Office',
    interviewerName: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Application saved successfully!');
    console.log('Form Data:', formData);
    handleReset();
  };

  const handleReset = () => {
    setFormData({
      candidateName: '',
      department: '',
      position: '',
      contactNo: '',
      emailId: '',
      interviewDate: '',
      interviewMode: 'In-Office',
      interviewerName: '',
    });
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="section-body" style={{ fontFamily: 'Roboto, sans-serif' }}>
      <form onSubmit={handleSubmit}>
        <h3 className="text-sm font-medium text-gray-700 mb-3 uppercase" style={{
          color: '#1e3a5f',
          letterSpacing: '0.05em'
        }}>
          Candidate Personal &amp; Professional Information
        </h3>

        {/* Row 1 - 5 Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 mb-4">
          <div>
            <label className="text-xs font-medium text-gray-900 mb-1 block">
              Candidate Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.candidateName}
              onChange={(e) => handleChange('candidateName', e.target.value)}
              className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-1 focus:ring-blue-500 focus:border-transparent focus:outline-none"
              placeholder="Enter full name"
              required
            />
          </div>

          <div>
            <label className="text-xs font-medium text-gray-900 mb-1 block">
              Department <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.department}
              onChange={(e) => handleChange('department', e.target.value)}
              className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-1 focus:ring-blue-500 focus:border-transparent focus:outline-none"
              required
            >
              <option value="">Select Department</option>
              <option value="Engineering">Engineering</option>
              <option value="Human Resources">Human Resources</option>
              <option value="Finance">Finance</option>
              <option value="Marketing">Marketing</option>
              <option value="Sales">Sales</option>
              <option value="Operations">Operations</option>
              <option value="Legal">Legal</option>
              <option value="Administration">Administration</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-medium text-gray-900 mb-1 block">
              Position Applied For <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.position}
              onChange={(e) => handleChange('position', e.target.value)}
              className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-1 focus:ring-blue-500 focus:border-transparent focus:outline-none"
              placeholder="Enter position"
              required
            />
          </div>

          <div>
            <label className="text-xs font-medium text-gray-900 mb-1 block">
              Contact Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              value={formData.contactNo}
              onChange={(e) => handleChange('contactNo', e.target.value)}
              className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-1 focus:ring-blue-500 focus:border-transparent focus:outline-none"
              placeholder="Enter contact number"
              required
            />
          </div>

          <div>
            <label className="text-xs font-medium text-gray-900 mb-1 block">
              Official Email ID
            </label>
            <input
              type="email"
              value={formData.emailId}
              onChange={(e) => handleChange('emailId', e.target.value)}
              className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-1 focus:ring-blue-500 focus:border-transparent focus:outline-none"
              placeholder="Enter email address"
            />
          </div>
        </div>

        {/* Row 2 - 3 Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
          <div>
            <label className="text-xs font-medium text-gray-900 mb-1 block">
              Interview Date
            </label>
            <input
              type="date"
              value={formData.interviewDate}
              onChange={(e) => handleChange('interviewDate', e.target.value)}
              className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-1 focus:ring-blue-500 focus:border-transparent focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-gray-900 mb-1 block">
              Interview Mode
            </label>
            <div className="flex items-center gap-4 mt-2">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="interviewMode"
                  value="In-Office"
                  checked={formData.interviewMode === 'In-Office'}
                  onChange={(e) => handleChange('interviewMode', e.target.value)}
                  className="w-3.5 h-3.5"
                />
                <span className="text-xs text-gray-700">In-Office</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="interviewMode"
                  value="Online"
                  checked={formData.interviewMode === 'Online'}
                  onChange={(e) => handleChange('interviewMode', e.target.value)}
                  className="w-3.5 h-3.5"
                />
                <span className="text-xs text-gray-700">Online</span>
              </label>
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-gray-900 mb-1 block">
              Interviewer Name
            </label>
            <input
              type="text"
              value={formData.interviewerName}
              onChange={(e) => handleChange('interviewerName', e.target.value)}
              className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-1 focus:ring-blue-500 focus:border-transparent focus:outline-none"
              placeholder="Enter interviewer name"
            />
          </div>
        </div>

        <hr className="my-3 opacity-10" />

        {/* Footer */}
        <div className="flex flex-col sm:flex-row justify-start items-start sm:items-center gap-2">
          <button
            type="submit"
            className="px-8 py-2 text-xs bg-[#0d3c68] hover:bg-[#0a2e50] text-white uppercase font-bold tracking-wider transition-colors"
          >
            Save Application
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-8 py-2 text-xs bg-red-600 hover:bg-red-700 text-white uppercase font-bold tracking-wider transition-colors"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}

export function GenericStepPage({ stepNumber, stepName, description }: GenericStepPageProps) {
  const [records, setRecords] = useState(generateMockRecords(stepNumber));
  const [searchTerm, setSearchTerm] = useState('');

  const handleDelete = (record: StepRecord) => {
    setRecords(records.filter((r) => r.id !== record.id));
  };

  const filteredRecords = records.filter((r) =>
    r.candidateName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    { key: 'candidateName', label: 'Candidate Name' },
    {
      key: 'status',
      label: 'Status',
      render: (value: unknown) => <StatusBadge status={value as CandidateStatus} />,
    },
    { key: 'createdAt', label: 'Created Date' },
  ];

  return (
    <div className="page-container">
      <PageHeader title={stepName} />

      <PrintHeader
        title="APPLICATION FORM"
        subtitle="(Filled by Recruitment Division)"
      />

      {/* Page Header */}
      <div className="page-header no-print">
        <div>
          <h1 className="page-title">APPLICATION FORM</h1>
          <p className="page-subtitle">Step 1: Application Entry Segment</p>
        </div>
        <PrintButton />
      </div>

      {/* Form Section */}
      <div className="section-card">
        <div className="section-header" style={{
          background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
          borderBottom: '2px solid #0d3c68'
        }}>
          <h2 className="section-title flex items-center gap-2" style={{
            color: '#0d3c68',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            letterSpacing: '0.1em'
          }}>
            <FileText className="h-4 w-4" />
            {stepNumber === 1 ? 'Application Form' : `${stepName} Form`}
          </h2>
        </div>

        {stepNumber === 1 ? (
          <Step1ApplicationFormContent />
        ) : (
          <div className="section-body">
            <p className="text-sm text-muted-foreground mb-4">
              This form will contain fields specific to {stepName.toLowerCase()}.
              Form fields will be added based on the detailed requirements document.
            </p>
            <div
              className="p-12 border-2 border-dashed border-border bg-muted/20 text-center"
              style={{ borderRadius: 'var(--radius)' }}
            >
              <div className="w-12 h-12 bg-muted mx-auto mb-3 flex items-center justify-center" style={{ borderRadius: 'var(--radius)' }}>
                <FileText className="h-6 w-6 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground">Form fields will be implemented here</p>
              <p className="text-xs text-muted-foreground mt-1">Based on your Word document specifications</p>
            </div>
          </div>
        )}
      </div>

      {/* Data Table Section */}
      <div className="section-card no-print">
        <div className="section-header">
          <h2 className="section-title">{stepNumber === 1 ? 'Application Records' : `${stepName} Records`}</h2>
        </div>

        {/* Toolbar */}
        <div className="toolbar border-t-0">
          <div className="search-input flex-1 max-w-sm">
            <Search />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search candidates..."
            />
          </div>
          <div className="text-xs text-muted-foreground">
            Showing {filteredRecords.length} of {records.length} records
          </div>
        </div>

        <DataTable
          columns={columns}
          data={filteredRecords}
          onEdit={(record) => console.log('Edit', record)}
          onDelete={handleDelete}
          onView={(record) => console.log('View', record)}
        />
      </div>
    </div>
  );
}

// Export individual step components
export const Step1ApplicationForm = () => (
  <GenericStepPage stepNumber={1} stepName="Application Form" description="Step 1: Application Entry Segment" />
);

export const Step2InterviewEvaluation = () => (
  <GenericStepPage stepNumber={2} stepName="Interview Evaluation" description="Evaluate candidate interview performance" />
);

export const Step3SelectionApproval = () => (
  <GenericStepPage stepNumber={3} stepName="Selection Approval" description="Manage candidate selection approvals" />
);

export const Step4CTCBreakup = () => (
  <GenericStepPage stepNumber={4} stepName="CTC Breakup" description="Define compensation structure" />
);

export const Step7DocumentChecklist = () => (
  <GenericStepPage stepNumber={7} stepName="Document Checklist" description="Track required documents" />
);

export const Step8BGVVerification = () => (
  <GenericStepPage stepNumber={8} stepName="BGV Verification" description="Background verification status" />
);

export const Step10NominationForm = () => (
  <GenericStepPage stepNumber={10} stepName="Nomination Form" description="Manage nominee information" />
);

export const Step11BankPayrollDetails = () => (
  <GenericStepPage stepNumber={11} stepName="Bank & Payroll Details" description="Collect payment information" />
);

export const Step12EmergencyContactDetails = () => (
  <GenericStepPage stepNumber={12} stepName="Emergency Contact Details" description="Record emergency contacts" />
);

export const Step13OfferLetter = () => (
  <GenericStepPage stepNumber={13} stepName="Offer Letter" description="Generate offer letters" />
);

export const Step14NDA = () => (
  <GenericStepPage stepNumber={14} stepName="NDA" description="Non-disclosure agreement management" />
);

export const Step17AppointmentLetter = () => (
  <GenericStepPage stepNumber={17} stepName="Appointment Letter" description="Generate appointment letters" />
);

export const Step20InductionForm = () => (
  <GenericStepPage stepNumber={20} stepName="Induction Form" description="Employee induction tracking" />
);

export const Step21TeamIntroduction = () => (
  <GenericStepPage stepNumber={21} stepName="Team Introduction" description="Team introduction status" />
);
