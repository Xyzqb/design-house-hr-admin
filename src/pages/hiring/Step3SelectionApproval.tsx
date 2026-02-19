import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileCheck, Save, RotateCcw, Plus, Search, FileText, ChevronDown, Edit2, Trash2, Eye } from 'lucide-react';
import { FormField, FormInput, FormTextarea, FormRadioGroup } from '@/components/common/FormComponents';
import { PageHeader } from '@/components/common/PageHeader';
import { PrintButton } from '@/components/common/PrintButton';
import { PrintHeader } from '@/components/common/PrintHeader';
import { DataTable } from '@/components/common/DataTable';
import { selectionApi } from '@/lib/api';
import { useAuthStore } from '@/stores/authStore';
import { showSuccessAlert, showErrorAlert, showDeleteConfirmation } from '@/utils/alerts';
import { cn } from '@/lib/utils';

export function Step3SelectionApproval() {
    const navigate = useNavigate();
    const { user } = useAuthStore();
    const [showForm, setShowForm] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [records, setRecords] = useState<any[]>([]);
    const [searchQuery, setSearchQuery] = useState('');

    const [formData, setFormData] = useState({
        _id: '',
        // 1. Candidate Details
        candidateName: '',
        department: '',
        positionSelectedFor: '',
        workLocation: 'Mohannagar, Ghaziabad',
        dateOfJoining: '',
        reportingTo: '',

        // 2. Recruitment Summary
        sourceOfHiring: '',
        sourceOthers: '',
        dateOfInterview: '',
        interviewedBy: '',
        evaluationSummary: '',

        // 3. CTC Recommendation
        proposedMonthlyCTC: '',
        proposedAnnualCTC: '',
        salaryStructure: '',
        budgetAvailability: '',

        // 4. Justification for Selection
        justification: '',

        // 5. Approvals Required
        hrManagerName: '',
        hrManagerSignatureDate: '',
        deptHeadName: '',
        deptHeadSignatureDate: '',

        // 6. Final Status
        managementDecision: '',
        managementName: '',
        managementSignatureDate: '',
        status: 'active'
    });

    useEffect(() => {
        fetchRecords();
    }, []);

    const fetchRecords = async () => {
        try {
            setLoading(true);
            const data = await selectionApi.getAll();
            setRecords(data);
        } catch (error: any) {
            showErrorAlert('Error', error.message || 'Failed to fetch records');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleReset = () => {
        setFormData({
            _id: '',
            candidateName: '',
            department: '',
            positionSelectedFor: '',
            workLocation: 'Mohannagar, Ghaziabad',
            dateOfJoining: '',
            reportingTo: '',
            sourceOfHiring: '',
            sourceOthers: '',
            dateOfInterview: '',
            interviewedBy: '',
            evaluationSummary: '',
            proposedMonthlyCTC: '',
            proposedAnnualCTC: '',
            salaryStructure: '',
            budgetAvailability: '',
            justification: '',
            hrManagerName: '',
            hrManagerSignatureDate: '',
            deptHeadName: '',
            deptHeadSignatureDate: '',
            managementDecision: '',
            managementName: '',
            managementSignatureDate: '',
            status: 'active'
        });
        setIsEditing(false);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const { _id, ...submitData } = formData;

            if (isEditing) {
                await selectionApi.update(_id, formData);
                showSuccessAlert('Updated', 'Selection note has been updated successfully.');
            } else {
                await selectionApi.create(submitData);
                showSuccessAlert('Saved', 'Selection approval note has been recorded successfully.');
            }
            setShowForm(false);
            handleReset();
            fetchRecords();
        } catch (error: any) {
            showErrorAlert('Error', error.message || 'Failed to save selection note');
        }
    };

    const handleEdit = (record: any) => {
        setFormData({
            ...record,
            dateOfJoining: record.dateOfJoining ? record.dateOfJoining.split('T')[0] : '',
            dateOfInterview: record.dateOfInterview ? record.dateOfInterview.split('T')[0] : '',
            hrManagerSignatureDate: record.hrManagerSignatureDate ? record.hrManagerSignatureDate.split('T')[0] : '',
            deptHeadSignatureDate: record.deptHeadSignatureDate ? record.deptHeadSignatureDate.split('T')[0] : '',
            managementSignatureDate: record.managementSignatureDate ? record.managementSignatureDate.split('T')[0] : '',
        });
        setIsEditing(true);
        setShowForm(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id: string) => {
        const confirmed = await showDeleteConfirmation();
        if (confirmed) {
            try {
                await selectionApi.delete(id);
                fetchRecords();
                showSuccessAlert('Deleted', 'Record deleted successfully');
            } catch (error: any) {
                showErrorAlert('Error', error.message || 'Failed to delete record');
            }
        }
    };

    const handleStatusChange = async (id: string, newStatus: string) => {
        try {
            await selectionApi.update(id, { status: newStatus });
            fetchRecords();
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to update status');
        }
    };

    const onView = (id: string) => {
        navigate(`/hiring/step-3/view/${id}`);
    };

    const filteredRecords = records.filter(rec =>
        rec.candidateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rec.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rec.positionSelectedFor.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="page-container bg-slate-50/50 min-h-full pb-10">
            <PageHeader
                title="SELECTION APPROVAL NOTE"
                rightElement={
                    <div className="flex items-center gap-2">
                        {!showForm && (
                            <button
                                onClick={() => {
                                    handleReset();
                                    setShowForm(true);
                                }}
                                className="btn btn-sm bg-green-700 text-white hover:bg-green-800 rounded-[2px] font-bold h-8 px-4 flex items-center gap-2"
                            >
                                <Plus className="h-4 w-4" />
                                <span>NEW SELECTION NOTE</span>
                            </button>
                        )}
                        <PrintButton />
                    </div>
                }
            />

            <PrintHeader title="Step 3 - Selection Approval Note" subtitle="Candidate Selection Workflow" />

            {showForm ? (
                <div className="section-card shadow-sm border-slate-200 overflow-hidden">
                    {/* FORM HEADER */}
                    <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                        <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                            <FileCheck className="h-4 w-4 text-[#0d3c68]" />
                            Selection Approval Note (Filled by Recruitment Division)
                        </h2>
                        <button
                            onClick={() => setShowForm(false)}
                            className="text-[11px] font-bold text-red-500 hover:text-red-700 uppercase tracking-tight"
                        >
                            Cancel
                        </button>
                    </div>

                    <div className="p-4">
                        <form onSubmit={handleSubmit} className="space-y-4">

                            {/* SECTION 1: CANDIDATE DETAILS */}
                            <div className="space-y-4">
                                <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                    <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">1</span>
                                    Candidate Details
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <FormField label="Name of Candidate:" required>
                                        <FormInput value={formData.candidateName} onChange={(e) => handleChange('candidateName', e.target.value)} required />
                                    </FormField>
                                    <FormField label="Department:" required>
                                        <FormInput value={formData.department} onChange={(e) => handleChange('department', e.target.value)} required placeholder="Enter Department" />
                                    </FormField>
                                    <FormField label="Position Selected For:" required>
                                        <FormInput value={formData.positionSelectedFor} onChange={(e) => handleChange('positionSelectedFor', e.target.value)} required />
                                    </FormField>
                                    <FormField label="Work Location:" required>
                                        <FormInput value={formData.workLocation} onChange={(e) => handleChange('workLocation', e.target.value)} required />
                                    </FormField>
                                    <FormField label="Date of Joining:" required>
                                        <FormInput type="date" value={formData.dateOfJoining} onChange={(e) => handleChange('dateOfJoining', e.target.value)} required />
                                    </FormField>
                                    <FormField label="Reporting To:" required>
                                        <FormInput value={formData.reportingTo} onChange={(e) => handleChange('reportingTo', e.target.value)} required />
                                    </FormField>
                                </div>
                            </div>

                            {/* SECTION 2: RECRUITMENT SUMMARY */}
                            <div className="space-y-4 pt-2">
                                <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                    <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">2</span>
                                    Recruitment Summary
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                                    <FormField label="Source of Hiring:" required className="md:col-span-1">
                                        <select
                                            className="form-input flex h-9 w-full rounded-[2px] border border-slate-200 bg-white px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus:border-[#0d3c68] disabled:cursor-not-allowed disabled:opacity-50"
                                            value={formData.sourceOfHiring}
                                            onChange={(e) => handleChange('sourceOfHiring', e.target.value)}
                                            required
                                        >
                                            <option value="">Select Source</option>
                                            <option value="Internal Referral">Internal Referral</option>
                                            <option value="Job Portal">Job Portal</option>
                                            <option value="Walk-in">Walk-in</option>
                                            <option value="Consultant">Consultant</option>
                                            <option value="Social Media">Social Media</option>
                                            <option value="Others">Others</option>
                                        </select>
                                    </FormField>
                                    {formData.sourceOfHiring === 'Others' && (
                                        <FormField label="Specify Others:" required>
                                            <FormInput value={formData.sourceOthers} onChange={(e) => handleChange('sourceOthers', e.target.value)} required />
                                        </FormField>
                                    )}
                                    <FormField label="Date of Interview:" required>
                                        <FormInput type="date" value={formData.dateOfInterview} onChange={(e) => handleChange('dateOfInterview', e.target.value)} required />
                                    </FormField>
                                    <FormField label="Interviewed By:" required className="md:col-span-1">
                                        <FormInput value={formData.interviewedBy} onChange={(e) => handleChange('interviewedBy', e.target.value)} required />
                                    </FormField>
                                    <FormField label="Evaluation Summary:" required className="md:col-span-2 text-center">
                                        <FormRadioGroup
                                            name="evaluationSummary"
                                            options={[
                                                { value: 'Selected', label: 'Selected' },
                                                { value: 'Hold', label: 'Hold' },
                                                { value: 'Rejected', label: 'Rejected' }
                                            ]}
                                            value={formData.evaluationSummary}
                                            onChange={(val) => handleChange('evaluationSummary', val)}
                                            className="justify-center"
                                        />
                                    </FormField>
                                </div>
                            </div>

                            {/* SECTION 3: CTC RECOMMENDATION */}
                            <div className="space-y-4 pt-2">
                                <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                    <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">3</span>
                                    CTC Recommendation
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                                    <FormField label="Proposed Monthly CTC:" required>
                                        <FormInput value={formData.proposedMonthlyCTC} onChange={(e) => handleChange('proposedMonthlyCTC', e.target.value)} required />
                                    </FormField>
                                    <FormField label="Proposed Annual CTC:" required>
                                        <FormInput value={formData.proposedAnnualCTC} onChange={(e) => handleChange('proposedAnnualCTC', e.target.value)} required />
                                    </FormField>
                                    <FormField label="Salary Structure:" required className="md:col-span-3">
                                        <FormRadioGroup
                                            name="salaryStructure"
                                            options={[
                                                { value: 'As per company slab', label: 'As per company slab' },
                                                { value: 'Exception Approved', label: 'Exception Approved (attach justification)' }
                                            ]}
                                            value={formData.salaryStructure}
                                            onChange={(val) => handleChange('salaryStructure', val)}
                                        />
                                    </FormField>
                                    <FormField label="Budget Availability:" required className="md:col-span-3">
                                        <FormRadioGroup
                                            name="budgetAvailability"
                                            options={[
                                                { value: 'Within Budget', label: 'Within Budget' },
                                                { value: 'Budget Exceeded', label: 'Budget Exceeded – Approval Required' }
                                            ]}
                                            value={formData.budgetAvailability}
                                            onChange={(val) => handleChange('budgetAvailability', val)}
                                        />
                                    </FormField>
                                </div>
                            </div>

                            {/* SECTION 4: JUSTIFICATION */}
                            <div className="space-y-4 pt-2">
                                <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                    <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">4</span>
                                    Justification for Selection
                                </h3>
                                <FormTextarea
                                    rows={4}
                                    value={formData.justification}
                                    onChange={(e) => handleChange('justification', e.target.value)}
                                    placeholder="Enter detailed justification for selecting the candidate..."
                                />
                            </div>

                            {/* SECTION 5: APPROVALS REQUIRED */}
                            <div className="space-y-2 pt-3 border-t border-slate-100">
                                <h3 className="text-xs font-bold text-slate-900 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                    <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">
                                        5
                                    </span>
                                    Approvals Required
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                    <div className="space-y-2">
                                        <h4 className="text-[11px] font-bold text-[#0d3c68] uppercase border-b border-slate-100 pb-1">
                                            HR Manager - Name
                                        </h4>
                                        <FormField label="Name:">
                                            <FormInput
                                                value={formData.hrManagerName}
                                                onChange={(e) => handleChange("hrManagerName", e.target.value)}
                                                placeholder="Enter name"
                                            />
                                        </FormField>
                                    </div>

                                    <div className="space-y-2">
                                        <h4 className="text-[11px] font-bold text-[#0d3c68] uppercase border-b border-slate-100 pb-1">
                                            HR Manager - Signature Date
                                        </h4>
                                        <div>
                                            <div className="text-[10px] text-slate-400 font-bold uppercase mb-1">
                                                Signature with Date
                                            </div>
                                            <FormInput
                                                type="date"
                                                value={formData.hrManagerSignatureDate}
                                                onChange={(e) =>
                                                    handleChange("hrManagerSignatureDate", e.target.value)
                                                }
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <h4 className="text-[11px] font-bold text-[#0d3c68] uppercase border-b border-slate-100 pb-1">
                                            Department Head - Name
                                        </h4>
                                        <FormField label="Name:">
                                            <FormInput
                                                value={formData.deptHeadName}
                                                onChange={(e) => handleChange("deptHeadName", e.target.value)}
                                                placeholder="Enter name"
                                            />
                                        </FormField>
                                    </div>

                                    <div className="space-y-2">
                                        <h4 className="text-[11px] font-bold text-[#0d3c68] uppercase border-b border-slate-100 pb-1">
                                            Department Head - Signature Date
                                        </h4>
                                        <div>
                                            <div className="text-[10px] text-slate-400 font-bold uppercase mb-1">
                                                Signature with Date
                                            </div>
                                            <FormInput
                                                type="date"
                                                value={formData.deptHeadSignatureDate}
                                                onChange={(e) =>
                                                    handleChange("deptHeadSignatureDate", e.target.value)
                                                }
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* SECTION 6: FINAL STATUS */}
                            <div className="space-y-3 pt-3 border-t border-slate-100 bg-slate-50/50 p-4 rounded">
                                <h3 className="text-xs font-bold text-slate-900 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                    <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">
                                        6
                                    </span>
                                    Final Status
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                                    <div className="md:col-span-6">
                                        <FormField label="Management Decision:" required>
                                            <FormRadioGroup
                                                name="managementDecision"
                                                options={[
                                                    { value: 'Approved for Offer Letter', label: 'Approved for Offer Letter' },
                                                    { value: 'Not Approved', label: 'Not Approved' },
                                                    { value: 'On Hold', label: 'On Hold' }
                                                ]}
                                                value={formData.managementDecision}
                                                onChange={(val) => handleChange('managementDecision', val)}
                                            />
                                        </FormField>
                                    </div>

                                    <div className="md:col-span-3">
                                        <FormField label="Management Person Name:">
                                            <FormInput
                                                value={formData.managementName}
                                                onChange={(e) => handleChange('managementName', e.target.value)}
                                                placeholder="Enter name"
                                            />
                                        </FormField>
                                    </div>

                                    <div className="md:col-span-3">
                                        <div className="pt-1">
                                            <div className="text-[10px] text-slate-400 font-bold uppercase mb-1">
                                                Management Signature with Date
                                            </div>
                                            <FormInput
                                                type="date"
                                                value={formData.managementSignatureDate}
                                                onChange={(e) => handleChange('managementSignatureDate', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* FORM FOOTER */}
                            <div className="flex flex-col sm:flex-row justify-end items-center gap-2 ">
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="group flex items-center gap-2 px-6 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 transition-all rounded-[2px]"
                                >
                                    <RotateCcw className="h-3.5 w-3.5 transition-transform group-hover:-rotate-45" />
                                    RESET FORM
                                </button>
                                <button
                                    type="submit"
                                    className="flex items-center gap-2 px-10 py-2 text-xs font-bold bg-[#0d3c68] text-white hover:bg-[#0a2e50] shadow-md hover:shadow-lg transition-all rounded-[2px] tracking-wide"
                                >
                                    <Save className="h-4 w-4" />
                                    {isEditing ? 'UPDATE SELECTION NOTE' : 'SAVE SELECTION NOTE'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            ) : (
                /* DATA TABLE VIEW */
                <div className="section-card no-print shadow-sm border-slate-200">
                    <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                        <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                            <FileText className="h-4 w-4 text-[#0d3c68]" />
                            Selection Approval Records
                        </h2>
                    </div>

                    <div className="p-0 border-t-0">
                        <div className="toolbar px-5 py-3 bg-slate-50/30 flex items-center justify-between border-b border-slate-100">
                            <div className="search-input flex-1 max-w-sm">
                                <Search className="h-4 w-4 text-slate-400" />
                                <input
                                    type="text"
                                    className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-slate-400"
                                    placeholder="Search candidates..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <div className="text-xs text-slate-500 font-medium">
                                Showing {filteredRecords.length} of {records.length} records
                            </div>
                        </div>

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
                                { key: 'candidateName', label: 'Candidate Name', width: '180px' },
                                { key: 'positionSelectedFor', label: 'Position', width: '150px' },
                                { key: 'department', label: 'Department', width: '120px' },
                                {
                                    key: 'dateOfJoining',
                                    label: 'Date of Joining',
                                    width: '120px',
                                    render: (val: any) => (
                                        <span className="text-slate-600 font-medium">
                                            {val ? new Date(val).toLocaleDateString() : 'N/A'}
                                        </span>
                                    )
                                },
                                {
                                    key: 'status',
                                    label: 'Status',
                                    width: '100px',
                                    align: 'center',
                                    render: (val: any, row: any) => (
                                        <div className="relative inline-block">
                                            <select
                                                value={val}
                                                className={cn(
                                                    "appearance-none cursor-pointer pl-2 pr-7 py-1 rounded-[2px] text-[10px] font-bold uppercase tracking-wider transition-all border outline-none",
                                                    val === 'active'
                                                        ? "bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
                                                        : "bg-red-50 text-red-700 border-red-200 hover:bg-red-100"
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
                                                    val === 'active' ? "text-green-700" : "text-red-700"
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
                            onView={(row) => onView(row._id)}
                            loading={loading}
                        />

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
                </div>
            )}
        </div>
    );
}
