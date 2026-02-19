import { useState } from 'react';
import { Search, UserPlus, Users } from 'lucide-react';
import { DataTable } from '@/components/common/DataTable';
import { FormField, FormInput, FormSelect } from '@/components/common/FormComponents';
import { showSuccessAlert } from '@/utils/alerts';
import { DEPARTMENTS } from '@/utils/constants';
import { Employee } from '@/types';
import { PageHeader } from '@/components/common/PageHeader';
import { cn } from '@/lib/utils';

// Mock data for 5000+ records simulation
const generateMockEmployees = (count: number): Employee[] => {
  const statuses: ('active' | 'inactive' | 'on-leave')[] = ['active', 'inactive', 'on-leave'];
  const designations = ['Software Engineer', 'Senior Engineer', 'Tech Lead', 'Manager', 'Director', 'VP'];
  const firstNames = ['John', 'Sarah', 'Michael', 'Emily', 'David', 'Jessica', 'Robert', 'Amanda', 'James', 'Lisa'];
  const lastNames = ['Smith', 'Johnson', 'Brown', 'Davis', 'Wilson', 'Miller', 'Taylor', 'Anderson', 'Thomas', 'White'];

  return Array.from({ length: count }, (_, i) => {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    return {
      id: `EMP${String(i + 1).padStart(5, '0')}`,
      employeeId: `EMP${String(i + 1).padStart(5, '0')}`,
      name: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@company.com`,
      phone: `+91 ${Math.floor(9000000000 + Math.random() * 999999999)}`,
      department: DEPARTMENTS[Math.floor(Math.random() * DEPARTMENTS.length)],
      designation: designations[Math.floor(Math.random() * designations.length)],
      joiningDate: new Date(2020 + Math.floor(Math.random() * 4), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString().split('T')[0],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  });
};

const mockEmployees = generateMockEmployees(150);

export function EmployeeListPage() {
  const [employees, setEmployees] = useState(mockEmployees);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: '',
    designation: '',
    joiningDate: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newEmployee: Employee = {
      id: `EMP${String(employees.length + 1).padStart(5, '0')}`,
      employeeId: `EMP${String(employees.length + 1).padStart(5, '0')}`,
      ...formData,
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setEmployees([newEmployee, ...employees]);
    showSuccessAlert('Employee Added', 'New employee has been added successfully.');
    setShowForm(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      department: '',
      designation: '',
      joiningDate: '',
    });
  };

  const handleDelete = (employee: Employee) => {
    setEmployees(employees.filter((e) => e.id !== employee.id));
  };

  const filteredEmployees = employees.filter(
    (e) =>
      e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.employeeId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const paginatedEmployees = filteredEmployees.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const columns = [
    {
      key: 'sno',
      label: 'S.No',
      width: '60px',
      align: 'center' as const,
      render: (_: any, __: any, index: number) => (
        <span className="text-slate-500 font-medium">{index + (currentPage - 1) * pageSize + 1}</span>
      )
    },
    { key: 'name', label: 'Employee Name', width: '200px' },
    { key: 'designation', label: 'Position', width: '180px' },
    { key: 'phone', label: 'Phone Number', width: '120px' },
    {
      key: 'email',
      label: 'Email',
      width: '200px',
      render: (val: any) => (
        <a href={`mailto:${val}`} className="text-[#0d3c68] hover:underline transition-all block truncate">
          {val}
        </a>
      )
    },
    { key: 'employeeId', label: 'Employee Code', width: '120px' },
    { key: 'department', label: 'Department' },
    { key: 'joiningDate', label: 'Joining Date', width: '110px' },
    {
      key: 'status',
      label: 'Status',
      width: '120px',
      align: 'center' as const,
      render: (val: any) => (
        <span className={cn(
          "px-2 py-1 rounded-[2px] text-[10px] font-bold uppercase tracking-wider border",
          val === 'active'
            ? "bg-green-50 text-green-700 border-green-200"
            : val === 'on-leave'
              ? "bg-yellow-50 text-yellow-700 border-yellow-200"
              : "bg-red-50 text-red-700 border-red-200"
        )}>
          {val}
        </span>
      ),
    },
    {
      key: 'createdBy',
      label: 'Created By',
      width: '120px',
      render: (val: any) => (
        <span className="text-red-600 font-bold text-[10px] uppercase truncate block">{val || 'Admin'}</span>
      )
    },
    {
      key: 'updatedAt',
      label: 'Last Update',
      width: '160px',
      render: (val: any) => (
        <span className="text-slate-500 font-medium text-[10px]">
          {val ? new Date(val).toLocaleString('en-GB', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
          }).replace(',', '') : 'N/A'}
        </span>
      )
    },
  ];

  return (
    <div className="page-container">
      <PageHeader
        title="EMPLOYEE MANAGEMENT"
        rightElement={
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn btn-sm bg-[#0d3c68] text-white hover:bg-[#0a2e50] rounded-[2px] font-bold h-8 px-4 flex items-center gap-2"
          >
            <UserPlus className="h-4 w-4" />
            <span>ADD EMPLOYEE</span>
          </button>
        }
      />

      {/* Add Employee Form */}
      {showForm && (
        <div className="section-card">
          <div className="section-header">
            <h2 className="section-title flex items-center gap-2">
              <UserPlus className="h-4 w-4" />
              Add New Employee
            </h2>
          </div>
          <div className="section-body">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 bg-primary text-primary-foreground text-xs flex items-center justify-center" style={{ borderRadius: 'var(--radius)' }}>1</span>
                  Personal Information
                </h3>
                <div className="form-grid-3">
                  <FormField label="Full Name" required>
                    <FormInput
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter full name"
                      required
                    />
                  </FormField>

                  <FormField label="Email Address" required>
                    <FormInput
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="email@company.com"
                      required
                    />
                  </FormField>

                  <FormField label="Phone Number" required>
                    <FormInput
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 XXXXXXXXXX"
                      required
                    />
                  </FormField>
                </div>
              </div>

              {/* Employment Details */}
              <div className="pt-4 border-t border-border">
                <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 bg-primary text-primary-foreground text-xs flex items-center justify-center" style={{ borderRadius: 'var(--radius)' }}>2</span>
                  Employment Details
                </h3>
                <div className="form-grid-3">
                  <FormField label="Department" required>
                    <FormSelect
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      options={DEPARTMENTS.map((d) => ({ value: d, label: d }))}
                      placeholder="Select department"
                      required
                    />
                  </FormField>

                  <FormField label="Designation" required>
                    <FormInput
                      value={formData.designation}
                      onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                      placeholder="e.g., Software Engineer"
                      required
                    />
                  </FormField>

                  <FormField label="Joining Date" required>
                    <FormInput
                      type="date"
                      value={formData.joiningDate}
                      onChange={(e) => setFormData({ ...formData, joiningDate: e.target.value })}
                      required
                    />
                  </FormField>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <button type="submit" className="btn btn-md btn-primary">
                  Add Employee
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="btn btn-md btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Employee List */}
      <div className="section-card">
        <div className="section-header">
          <h2 className="section-title flex items-center gap-2">
            <Users className="h-4 w-4" />
            Employee Records
          </h2>
        </div>

        {/* Toolbar */}
        <div className="toolbar border-t-0">
          <div className="search-input flex-1 max-w-md">
            <Search />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by name, email, or employee ID..."
            />
          </div>
          <div className="text-xs text-muted-foreground">
            Showing {(currentPage - 1) * pageSize + 1}-{Math.min(currentPage * pageSize, filteredEmployees.length)} of {filteredEmployees.length} records
          </div>
        </div>

        <DataTable
          columns={columns}
          data={paginatedEmployees}
          onEdit={(employee) => console.log('Edit', employee)}
          onDelete={handleDelete}
          onView={(employee) => console.log('View', employee)}
          pageSize={pageSize}
          currentPage={currentPage}
          totalItems={filteredEmployees.length}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}
