import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Save, RotateCcw, Plus, Search, FileText, ChevronDown, CheckCircle2, ClipboardList, Printer } from 'lucide-react';
import { FormField, FormInput, FormSelect } from '@/components/common/FormComponents';
import { PageHeader } from '@/components/common/PageHeader';
import { PrintButton } from '@/components/common/PrintButton';
import { PrintHeader } from '@/components/common/PrintHeader';
import { DataTable } from '@/components/common/DataTable';
import { showSuccessAlert, showErrorAlert } from '@/utils/alerts';
import { cn } from '@/lib/utils';
import { DEPARTMENTS } from '@/utils/constants';
import { itPolicyApi } from '@/lib/api';

export function Step15ITPolicy() {
    const navigate = useNavigate();
    const [showForm, setShowForm] = useState(false);
    const [records, setRecords] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [formData, setFormData] = useState({
        candidateName: '',
        employeeCode: '',
        designation: '',
        department: '',
        dateOfJoining: '',
        workLocation: 'Mohan Nagar, Ghaziabad',

        // Signatures Section
        employeeSignature: '',
        employeeSignatureDate: '',
        itDepartmentSignature: '',
        itDepartmentSignatureDate: '',
        hrDepartmentSignature: '',
        hrDepartmentSignatureDate: '',

        status: 'active'
    });

    useEffect(() => {
        fetchRecords();
    }, []);

    const fetchRecords = async () => {
        try {
            setLoading(true);
            const data = await itPolicyApi.getAll();
            setRecords(data);
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to load IT Policy records');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleReset = () => {
        setFormData({
            candidateName: '',
            employeeCode: '',
            designation: '',
            department: '',
            dateOfJoining: '',
            workLocation: 'Mohan Nagar, Ghaziabad',
            employeeSignature: '',
            employeeSignatureDate: '',
            itDepartmentSignature: '',
            itDepartmentSignatureDate: '',
            hrDepartmentSignature: '',
            hrDepartmentSignatureDate: '',
            status: 'active'
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if ((formData as any)._id) {
                await itPolicyApi.update((formData as any)._id, formData);
                showSuccessAlert('Policy Updated', 'The IT Policy record has been updated successfully.');
            } else {
                await itPolicyApi.create(formData);
                showSuccessAlert('Policy Acknowledged', 'The IT Policy acceptance has been recorded successfully.');
            }
            setShowForm(false);
            fetchRecords();
        } catch (error: any) {
            showErrorAlert('Error', error.message || 'Failed to save IT Policy');
        }
    };

    const handleEdit = (record: any) => {
        setFormData({
            ...record,
            dateOfJoining: record.dateOfJoining ? new Date(record.dateOfJoining).toISOString().split('T')[0] : '',
            employeeSignatureDate: record.employeeSignatureDate ? new Date(record.employeeSignatureDate).toISOString().split('T')[0] : '',
            itDepartmentSignatureDate: record.itDepartmentSignatureDate ? new Date(record.itDepartmentSignatureDate).toISOString().split('T')[0] : '',
            hrDepartmentSignatureDate: record.hrDepartmentSignatureDate ? new Date(record.hrDepartmentSignatureDate).toISOString().split('T')[0] : '',
        });
        setShowForm(true);
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this record?')) {
            try {
                await itPolicyApi.delete(id);
                showSuccessAlert('Deleted', 'Record deleted successfully');
                fetchRecords();
            } catch (error: any) {
                showErrorAlert('Error', 'Failed to delete record');
            }
        }
    };

    const handleStatusChange = async (id: string, newStatus: string) => {
        try {
            await itPolicyApi.update(id, { status: newStatus });
            fetchRecords();
            showSuccessAlert('Status Updated', 'Record status updated successfully.');
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to update status');
        }
    };

    const filteredRecords = records.filter(record =>
        record.candidateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        record.employeeCode?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        record.designation.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const deptOptions = DEPARTMENTS.map(dept => ({ value: dept, label: dept }));

    return (
        <div className="page-container bg-slate-50/50 min-h-screen pb-10">
            <PageHeader
                title="IT POLICY & ACCEPTANCE"
                rightElement={
                    <div className="flex items-center gap-2 no-print">
                        {!showForm && (
                            <button
                                onClick={() => {
                                    handleReset();
                                    setShowForm(true);
                                }}
                                className="btn btn-sm bg-green-700 text-white hover:bg-green-800 rounded-[2px] font-bold h-8 px-4 flex items-center gap-2"
                            >
                                <Plus className="h-4 w-4" />
                                <span>NEW IT POLICY</span>
                            </button>
                        )}
                        <PrintButton />
                    </div>
                }
            />

            {showForm ? (
                <div className="section-card shadow-sm border-slate-200 overflow-hidden no-print">
                    <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                        <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                            <ClipboardList className="h-4 w-4 text-[#0d3c68]" />
                            IT Policy & Acceptance Sheet
                        </h2>
                        <button
                            onClick={() => setShowForm(false)}
                            className="text-[11px] font-bold text-red-500 hover:text-red-700 uppercase tracking-tight"
                        >
                            Cancel
                        </button>
                    </div>

                    <div className="p-4">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* SECTION 1: EMPLOYEE DETAILS */}
                            <div className="space-y-4">
                                <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                    <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">1</span>
                                    Employee Information
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                                    <FormField label="1. Employee Name:" required>
                                        <FormInput value={formData.candidateName} onChange={(e) => handleChange('candidateName', e.target.value)} required />
                                    </FormField>
                                    <FormField label="2. Employee Code (HR):">
                                        <FormInput value={formData.employeeCode} onChange={(e) => handleChange('employeeCode', e.target.value)} />
                                    </FormField>
                                    <FormField label="3. Designation:" required>
                                        <FormInput value={formData.designation} onChange={(e) => handleChange('designation', e.target.value)} required />
                                    </FormField>
                                    <FormField label="4. Department:" required>
                                        <FormSelect options={deptOptions} value={formData.department} onChange={(e) => handleChange('department', e.target.value)} required />
                                    </FormField>
                                    <FormField label="5. Date of Joining:" required>
                                        <FormInput type="date" value={formData.dateOfJoining} onChange={(e) => handleChange('dateOfJoining', e.target.value)} required />
                                    </FormField>
                                    <FormField label="6. Work Location:" className="md:col-span-2">
                                        <FormInput value={formData.workLocation} onChange={(e) => handleChange('workLocation', e.target.value)} />
                                    </FormField>
                                </div>
                            </div>

                            {/* SECTION 2: SIGNATURES SECTION */}
                            <div className="space-y-4 pt-2">
                                <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                    <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">2</span>
                                    Signatures Section (Optional)
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                                    <FormField label="Employee Signature:">
                                        <FormInput value={formData.employeeSignature} onChange={(e) => handleChange('employeeSignature', e.target.value)} placeholder="Name / Digital Signature" />
                                    </FormField>
                                    <FormField label="Date:">
                                        <FormInput type="date" value={formData.employeeSignatureDate} onChange={(e) => handleChange('employeeSignatureDate', e.target.value)} />
                                    </FormField>

                                    <FormField label="IT Department Signature:">
                                        <FormInput value={formData.itDepartmentSignature} onChange={(e) => handleChange('itDepartmentSignature', e.target.value)} placeholder="Name / digital signature" />
                                    </FormField>
                                    <FormField label="Date:">
                                        <FormInput type="date" value={formData.itDepartmentSignatureDate} onChange={(e) => handleChange('itDepartmentSignatureDate', e.target.value)} />
                                    </FormField>

                                    <FormField label="HR Department Signature:">
                                        <FormInput value={formData.hrDepartmentSignature} onChange={(e) => handleChange('hrDepartmentSignature', e.target.value)} placeholder="Name / digital signature" />
                                    </FormField>
                                    <FormField label="Date:">
                                        <FormInput type="date" value={formData.hrDepartmentSignatureDate} onChange={(e) => handleChange('hrDepartmentSignatureDate', e.target.value)} />
                                    </FormField>
                                </div>
                            </div>

                            {/* FORM FOOTER */}
                            <div className="flex flex-col sm:flex-row justify-between items-center bg-slate-50/50 -mx-4 -mb-4 px-5 py-3 border-t border-slate-100 mt-6">
                                <p className="text-[10px] text-slate-500 font-medium leading-relaxed italic max-w-lg">
                                    I confirm that this acknowledgment represents an unbiased and accurate record of the IT Policy acceptance.
                                </p>

                                <div className="flex items-center gap-2 mt-2 sm:mt-0">
                                    <button
                                        type="button"
                                        onClick={handleReset}
                                        className="group flex items-center gap-2 px-5 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 transition-all rounded-[2px]"
                                    >
                                        <RotateCcw className="h-3.5 w-3.5 transition-transform group-hover:-rotate-45" />
                                        RESET FORM
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex items-center gap-2 px-8 py-2 text-xs font-bold bg-[#0d3c68] text-white hover:bg-[#0a2e50] shadow-md hover:shadow-lg transition-all rounded-[2px] tracking-wide"
                                    >
                                        <Save className="h-4 w-4" />
                                        SAVE POLICY
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            ) : (
                <div className="section-card no-print animate-in fade-in duration-500 shadow-sm border-slate-200">
                    <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                        <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                            <FileText className="h-4 w-4 text-[#0d3c68]" />
                            IT Policy Records
                        </h2>
                    </div>

                    <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-4">
                        <div className="flex-1 max-w-sm relative">
                            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                            <input
                                type="text"
                                className="w-full h-8 pl-9 pr-4 text-[12px] border border-slate-200 rounded-[2px] focus:outline-none focus:ring-1 focus:ring-[#0d3c68] focus:border-[#0d3c68] transition-all"
                                placeholder="Search records..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <div className="text-[11px] font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full uppercase tracking-tight">
                            Total: {records.length} {records.length === 1 ? 'Record' : 'Records'}
                        </div>
                    </div>

                    <div className="p-0">
                        <DataTable
                            columns={[
                                {
                                    key: 'sno',
                                    label: 'S.No',
                                    width: '60px',
                                    align: 'center',
                                    render: (_: any, __: any, index: number) => (
                                        <span className="text-slate-500 font-medium">{index + 1}</span>
                                    )
                                },
                                { key: 'candidateName', label: 'Employee Name', width: '250px' },
                                { key: 'employeeCode', label: 'Employee Code', width: '150px' },
                                { key: 'department', label: 'Department', width: '180px' },
                                {
                                    key: 'dateOfJoining',
                                    label: 'Joining Date',
                                    width: '150px',
                                    render: (val: any) => (
                                        <span className="text-slate-600 font-medium tracking-tight">
                                            {val ? new Date(val).toLocaleDateString('en-GB') : 'N/A'}
                                        </span>
                                    )
                                },
                                {
                                    key: 'status',
                                    label: 'Status',
                                    width: '120px',
                                    align: 'center',
                                    render: (val: any, row: any) => (
                                        <div className="relative inline-block">
                                            <select
                                                value={val || 'active'}
                                                className={cn(
                                                    "appearance-none cursor-pointer pl-2 pr-7 py-1 rounded-[2px] text-[10px] font-bold uppercase tracking-wider transition-all border outline-none",
                                                    val === 'inactive'
                                                        ? "bg-red-50 text-red-700 border-red-200 hover:bg-red-100"
                                                        : "bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
                                                )}
                                                onChange={(e) => handleStatusChange(row._id, e.target.value)}
                                            >
                                                <option value="active">Active</option>
                                                <option value="inactive">Inactive</option>
                                            </select>
                                            <ChevronDown
                                                size={10}
                                                className={cn(
                                                    "absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none",
                                                    val === 'inactive' ? "text-red-700" : "text-green-700"
                                                )}
                                            />
                                        </div>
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
                            ]}
                            data={filteredRecords}
                            onEdit={handleEdit}
                            onDelete={(row) => handleDelete(row._id)}
                            onView={(row) => navigate(`/hiring/step-15/view/${row._id}`)}
                            loading={loading}
                        />
                    </div>

                    <style>{`
                        .data-table td {
                            white-space: nowrap !important;
                            font-size: 11px !important;
                            padding: 8px 12px !important;
                            vertical-align: middle !important;
                        }
                        .data-table th {
                            white-space: nowrap !important;
                            font-size: 11px !important;
                            font-weight: 700 !important;
                            text-transform: uppercase !important;
                            background-color: #0d3c68 !important;
                            color: white !important;
                        }
                    `}</style>
                </div>
            )}
        </div>
    );
}

export default Step15ITPolicy;
