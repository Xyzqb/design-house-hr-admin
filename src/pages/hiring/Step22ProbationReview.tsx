import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ClipboardCheck, Save, RotateCcw, Plus, Search, ClipboardList, ChevronDown, Eye } from 'lucide-react';
import { FormField, FormInput } from '@/components/common/FormComponents';
import { PageHeader } from '@/components/common/PageHeader';
import { PrintButton } from '@/components/common/PrintButton';
import { PrintHeader } from '@/components/common/PrintHeader';
import { DataTable } from '@/components/common/DataTable';
import { showSuccessAlert, showErrorAlert } from '@/utils/alerts';
import { cn } from '@/lib/utils';
import { probationReviewApi } from '@/lib/api';

const EVALUATION_CRITERIA = [
    { id: 1, title: "Job Knowledge & Skills", description: "Understanding of role, processes, and required skills" },
    { id: 2, title: "Quality of Work", description: "Accuracy, attention to detail, and output quality" },
    { id: 3, title: "Productivity & Timeliness", description: "Ability to meet deadlines and manage workload" },
    { id: 4, title: "Communication & Coordination", description: "Communication with team, seniors, and clients" },
    { id: 5, title: "Discipline & Attendance", description: "Punctuality, attendance, and adherence to company policies" },
    { id: 6, title: "Initiative & Attitude", description: "Willingness to learn, take responsibility, and show ownership" },
    { id: 7, title: "Compliance & Conduct", description: "Adherence to Company policies, Code of Conduct, IT & confidentiality rules" }
];

const RATINGS = ["Excellent", "Good", "Average", "Needs Improvement"];
const COMPLIANCE_RATINGS = ["Fully Compliant", "Partially Compliant", "Non-compliant"];

const defaultFormData = () => ({
    candidateName: '',
    uniqueId: '',
    department: '',
    designation: '',
    joiningDate: '',
    reviewDate: new Date().toISOString().split('T')[0],
    reportingManager: '',
    evaluations: EVALUATION_CRITERIA.map(c => ({ id: c.id, rating: '', comments: '' })),
    overallAssessment: '',
    overallRemarks: '',
    finalRecommendation: '',
    extensionDuration: '',
    recommendationComments: '',
    // Employee Acknowledgement
    employeeSignatureName: '',
    employeeAckDate: '',
    // Manager & HR Approval
    reportingManagerSignatureName: '',
    reportingManagerDate: '',
    hrName: '',
    hrDate: '',
});

export function Step22ProbationReview() {
    const navigate = useNavigate();
    const [showForm, setShowForm] = useState(false);
    const [records, setRecords] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState<any>(defaultFormData());

    useEffect(() => {
        fetchRecords();
    }, []);

    const fetchRecords = async () => {
        try {
            setLoading(true);
            const data = await probationReviewApi.getAll();
            setRecords(data);
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to load probation review records');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (field: string, value: any) => {
        setFormData((prev: any) => ({ ...prev, [field]: value }));
    };

    const handleEvaluationChange = (idx: number, field: 'rating' | 'comments', value: string) => {
        const newEvaluations = [...formData.evaluations];
        newEvaluations[idx] = { ...newEvaluations[idx], [field]: value };
        setFormData((prev: any) => ({ ...prev, evaluations: newEvaluations }));
    };

    const handleReset = () => {
        setFormData(defaultFormData());
    };

    const handleSave = async () => {
        try {
            if (formData._id) {
                await probationReviewApi.update(formData._id, formData);
                showSuccessAlert('Updated', 'Probation review has been updated successfully.');
            } else {
                await probationReviewApi.create(formData);
                showSuccessAlert('Saved', 'Probation review has been saved successfully.');
            }
            setShowForm(false);
            setFormData(defaultFormData());
            fetchRecords();
        } catch (error: any) {
            showErrorAlert('Error', error.message || 'Failed to save probation review');
        }
    };

    const handleDelete = async (id: string) => {
        try {
            await probationReviewApi.delete(id);
            showSuccessAlert('Deleted', 'Record deleted successfully.');
            fetchRecords();
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to delete record');
        }
    };

    const handleStatusChange = async (id: string, newStatus: string) => {
        try {
            await probationReviewApi.update(id, { status: newStatus });
            fetchRecords();
            showSuccessAlert('Status Updated', 'Record status has been updated successfully.');
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to update status');
        }
    };

    return (
        <div className="page-container bg-slate-50/50 min-h-screen pb-10">
            <PageHeader
                title="PROBATION REVIEW"
                rightElement={
                    <div className="flex items-center gap-2">
                        {!showForm && (
                            <button
                                onClick={() => { setFormData(defaultFormData()); setShowForm(true); }}
                                className="btn btn-sm bg-green-700 text-white hover:bg-green-800 rounded-[2px] font-bold h-8 px-4 flex items-center gap-2 no-print"
                            >
                                <Plus className="h-4 w-4" />
                                <span>NEW PROBATION FORM</span>
                            </button>
                        )}
                        <PrintButton />
                    </div>
                }
            />

            {!showForm && <PrintHeader title="Step 22 - Probation Review Form" subtitle="Employee Performance Assessment" />}

            {showForm ? (
                /* FORM VIEW */
                <div className="section-card shadow-sm border-slate-200 overflow-hidden no-print">
                    <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                        <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                            <ClipboardCheck className="h-4 w-4 text-[#0d3c68]" />
                            Probation Review Details
                        </h2>
                        <button onClick={() => setShowForm(false)} className="text-[11px] font-bold text-red-500 hover:text-red-700 uppercase tracking-tight">
                            Cancel
                        </button>
                    </div>

                    <div className="p-4">
                        <div className="space-y-6">
                            {/* SECTION 1: EMPLOYEE INFO */}
                            <div className="space-y-4">
                                <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                    <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">1</span>
                                    Employee Information
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                    <FormField label="Employee Name:" required>
                                        <FormInput value={formData.candidateName} onChange={(e) => handleChange('candidateName', e.target.value)} required />
                                    </FormField>
                                    <FormField label="Unique ID:">
                                        <FormInput value={formData.uniqueId} onChange={(e) => handleChange('uniqueId', e.target.value)} />
                                    </FormField>
                                    <FormField label="Department:">
                                        <FormInput value={formData.department} onChange={(e) => handleChange('department', e.target.value)} />
                                    </FormField>
                                    <FormField label="Designation:">
                                        <FormInput value={formData.designation} onChange={(e) => handleChange('designation', e.target.value)} />
                                    </FormField>
                                    <FormField label="Joining Date:">
                                        <FormInput type="date" value={formData.joiningDate} onChange={(e) => handleChange('joiningDate', e.target.value)} />
                                    </FormField>
                                    <FormField label="Review Date:">
                                        <FormInput type="date" value={formData.reviewDate} onChange={(e) => handleChange('reviewDate', e.target.value)} />
                                    </FormField>
                                    <FormField label="Reporting Manager:">
                                        <FormInput value={formData.reportingManager} onChange={(e) => handleChange('reportingManager', e.target.value)} />
                                    </FormField>
                                </div>
                            </div>

                            {/* SECTION 2: PERFORMANCE EVALUATION */}
                            <div className="space-y-4">
                                <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                    <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">2</span>
                                    Performance Evaluation
                                </h3>
                                <div className="space-y-4">
                                    {EVALUATION_CRITERIA.map((criterion, idx) => (
                                        <div key={criterion.id} className="p-4 border border-slate-200 rounded-sm bg-slate-50/30 space-y-3">
                                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                                                <div>
                                                    <h4 className="text-[11px] font-bold text-[#0d3c68] uppercase tracking-tight">{criterion.id}. {criterion.title}</h4>
                                                    <p className="text-[10px] text-slate-500 italic">{criterion.description}</p>
                                                </div>
                                                <div className="flex flex-wrap items-center gap-3">
                                                    {(criterion.id === 7 ? COMPLIANCE_RATINGS : RATINGS).map(rate => (
                                                        <label key={rate} className="flex items-center gap-1.5 cursor-pointer group">
                                                            <input
                                                                type="radio"
                                                                name={`rating-${criterion.id}`}
                                                                value={rate}
                                                                checked={formData.evaluations[idx]?.rating === rate}
                                                                onChange={(e) => handleEvaluationChange(idx, 'rating', e.target.value)}
                                                                className="h-3.5 w-3.5 text-[#0d3c68] focus:ring-[#0d3c68] border-slate-300"
                                                            />
                                                            <span className="text-[10.5px] font-medium text-slate-700 group-hover:text-[#0d3c68] transition-colors">{rate}</span>
                                                        </label>
                                                    ))}
                                                </div>
                                            </div>
                                            <textarea
                                                placeholder="Comments/Specific feedback..."
                                                value={formData.evaluations[idx]?.comments || ''}
                                                onChange={(e) => handleEvaluationChange(idx, 'comments', e.target.value)}
                                                className="w-full text-[11px] p-2 border border-slate-200 rounded-sm focus:ring-1 focus:ring-[#0d3c68] focus:border-[#0d3c68] bg-white min-h-[60px]"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* SECTION 3: ASSESSMENT & RECOMMENDATION */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                        Overall Assessment
                                    </h3>
                                    <div className="p-4 border border-slate-400 rounded-sm bg-white space-y-3">
                                        <div className="flex flex-wrap gap-4">
                                            {["Exceeds expectations", "Meets expectations", "Needs improvement", "Unsatisfactory"].map(assessment => (
                                                <label key={assessment} className="flex items-center gap-2 cursor-pointer">
                                                    <input
                                                        type="radio"
                                                        name="overallAssessment"
                                                        value={assessment}
                                                        checked={formData.overallAssessment === assessment}
                                                        onChange={(e) => handleChange('overallAssessment', e.target.value)}
                                                        className="h-4 w-4 text-[#0d3c68] focus:ring-[#0d3c68]"
                                                    />
                                                    <span className="text-[11px] font-bold text-slate-700">{assessment}</span>
                                                </label>
                                            ))}
                                        </div>
                                        <textarea
                                            placeholder="Overall remarks..."
                                            value={formData.overallRemarks}
                                            onChange={(e) => handleChange('overallRemarks', e.target.value)}
                                            className="w-full text-[11px] p-2 border border-slate-200 rounded-sm min-h-[80px]"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                        Final Recommendation
                                    </h3>
                                    <div className="p-4 border border-slate-400 rounded-sm bg-white space-y-4">
                                        <div className="flex flex-wrap gap-4">
                                            {["Confirm Employment", "Extend Probation", "Terminate Employment"].map(rec => (
                                                <label key={rec} className="flex items-center gap-2 cursor-pointer">
                                                    <input
                                                        type="radio"
                                                        name="finalRecommendation"
                                                        value={rec}
                                                        checked={formData.finalRecommendation === rec}
                                                        onChange={(e) => handleChange('finalRecommendation', e.target.value)}
                                                        className="h-4 w-4 text-[#0d3c68] focus:ring-[#0d3c68]"
                                                    />
                                                    <span className="text-[11px] font-bold text-slate-700">{rec}</span>
                                                </label>
                                            ))}
                                        </div>
                                        {formData.finalRecommendation === "Extend Probation" && (
                                            <div className="flex items-center gap-2">
                                                <span className="text-[10px] font-bold uppercase text-slate-500">Duration:</span>
                                                <input
                                                    type="text"
                                                    placeholder="e.g. 3 Months"
                                                    value={formData.extensionDuration}
                                                    onChange={(e) => handleChange('extensionDuration', e.target.value)}
                                                    className="flex-1 text-[11px] border-b border-slate-300 focus:border-[#0d3c68] p-1"
                                                />
                                            </div>
                                        )}
                                        <textarea
                                            placeholder="Recommendation details..."
                                            value={formData.recommendationComments}
                                            onChange={(e) => handleChange('recommendationComments', e.target.value)}
                                            className="w-full text-[11px] p-2 border border-slate-200 rounded-sm min-h-[60px]"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* SECTION 4: EMPLOYEE ACKNOWLEDGEMENT */}
                            <div className="space-y-4">
                                <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                    <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">3</span>
                                    Employee Acknowledgement
                                </h3>
                                <p className="text-[11px] text-slate-500 italic">
                                    I acknowledge that this probation review has been discussed with me and I understand the feedback shared.
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <FormField label="Employee Name & Signature:">
                                        <FormInput value={formData.employeeSignatureName} onChange={(e) => handleChange('employeeSignatureName', e.target.value)} placeholder="Enter name" />
                                    </FormField>
                                    <FormField label="Employee Date:">
                                        <FormInput type="date" value={formData.employeeAckDate} onChange={(e) => handleChange('employeeAckDate', e.target.value)} />
                                    </FormField>
                                </div>
                            </div>

                            {/* SECTION 5: MANAGER & HR APPROVAL */}
                            <div className="space-y-4">
                                <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                    <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">4</span>
                                    Manager & HR Approval
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                    <FormField label="Reporting Manager Name:">
                                        <FormInput value={formData.reportingManagerSignatureName} onChange={(e) => handleChange('reportingManagerSignatureName', e.target.value)} placeholder="Enter name" />
                                    </FormField>
                                    <FormField label="Reporting Manager Date:">
                                        <FormInput type="date" value={formData.reportingManagerDate} onChange={(e) => handleChange('reportingManagerDate', e.target.value)} />
                                    </FormField>
                                    <FormField label="HR Name & Signature:">
                                        <FormInput value={formData.hrName} onChange={(e) => handleChange('hrName', e.target.value)} />
                                    </FormField>
                                    <FormField label="HR Date:">
                                        <FormInput type="date" value={formData.hrDate} onChange={(e) => handleChange('hrDate', e.target.value)} />
                                    </FormField>
                                </div>
                            </div>

                            {/* FORM FOOTER */}
                            <div className="flex flex-col sm:flex-row justify-between items-center bg-slate-50/50 -mx-4 -mb-4 px-5 py-3 border-t border-slate-100 mt-6">
                                <p className="text-[10px] text-slate-500 font-medium leading-relaxed italic max-w-lg">
                                    This review is conducted as per Company HR policy. Confirmation, extension, or termination shall be governed strictly by Company rules.
                                </p>
                                <div className="flex items-center gap-2 mt-2 sm:mt-0">
                                    <button type="button" onClick={handleReset} className="group flex items-center gap-2 px-5 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 transition-all rounded-[2px]">
                                        <RotateCcw className="h-3.5 w-3.5 transition-transform group-hover:-rotate-45" />
                                        RESET FORM
                                    </button>
                                    <button type="button" onClick={handleSave} className="flex items-center gap-2 px-8 py-2 text-xs font-bold bg-[#0d3c68] text-white hover:bg-[#0a2e50] shadow-md hover:shadow-lg transition-all rounded-[2px] tracking-wide">
                                        <Save className="h-4 w-4" />
                                        SAVE EVALUATION
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                /* DATA TABLE VIEW */
                <div className="section-card shadow-sm border-slate-200 overflow-hidden no-print">
                    <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                        <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                            <ClipboardList className="h-4 w-4 text-[#0d3c68]" />
                            Probation Review Records
                        </h2>
                    </div>
                    <div className="p-0">
                        <div className="toolbar px-5 py-3 bg-slate-50/30 flex items-center justify-between border-b border-slate-100">
                            <div className="search-input flex-1 max-w-sm">
                                <Search className="h-4 w-4 text-slate-400" />
                                <input type="text" className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-slate-400" placeholder="Search employee..." />
                            </div>
                            <div className="text-[11px] font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full uppercase tracking-tight">
                                Total: {records.length} {records.length === 1 ? 'Record' : 'Records'}
                            </div>
                        </div>
                        <DataTable
                            columns={[
                                {
                                    key: 'sno', label: 'S.No', width: '60px', align: 'center',
                                    render: (_: any, __: any, index: number) => (
                                        <span className="text-slate-500 font-medium">{index + 1}</span>
                                    )
                                },
                                { key: 'candidateName', label: 'Employee Name', width: '200px' },
                                { key: 'uniqueId', label: 'Unique ID', width: '120px' },
                                { key: 'designation', label: 'Designation', width: '180px' },
                                { key: 'department', label: 'Department', width: '150px' },
                                { key: 'reviewDate', label: 'Review Date', width: '130px' },
                                {
                                    key: 'finalRecommendation', label: 'Recommendation', width: '180px',
                                    render: (val: any) => (
                                        <span className={cn(
                                            "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase",
                                            val === 'Confirm Employment' ? 'bg-green-100 text-green-700' :
                                                val === 'Terminate Employment' ? 'bg-red-100 text-red-700' :
                                                    'bg-amber-100 text-amber-700'
                                        )}>{val || '-'}</span>
                                    )
                                },
                                {
                                    key: 'status', label: 'Status', width: '120px', align: 'center',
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
                                                onChange={(e) => handleStatusChange(row.id, e.target.value)}
                                            >
                                                <option value="active">Active</option>
                                                <option value="inactive">Inactive</option>
                                            </select>
                                            <ChevronDown size={10} className={cn("absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none", val === 'inactive' ? "text-red-700" : "text-green-700")} />
                                        </div>
                                    )
                                },
                                {
                                    key: 'createdBy', label: 'Created By', width: '120px',
                                    render: (val: any) => (
                                        <span className="text-red-600 font-bold text-[10px] uppercase truncate block">{val || 'Admin'}</span>
                                    )
                                },
                                {
                                    key: 'updatedAt', label: 'Last Update', width: '160px',
                                    render: (val: any) => (
                                        <span className="text-slate-500 font-medium text-[10px]">
                                            {val ? new Date(val).toLocaleString('en-GB', {
                                                day: '2-digit', month: '2-digit', year: 'numeric',
                                                hour: '2-digit', minute: '2-digit', hour12: true
                                            }).replace(',', '') : 'N/A'}
                                        </span>
                                    )
                                },
                            ]}
                            data={records.map((rec) => ({ ...rec, id: rec._id }))}
                            onEdit={(row) => {
                                setFormData({
                                    ...row,
                                    _id: row.id,
                                    evaluations: row.evaluations?.length ? row.evaluations : EVALUATION_CRITERIA.map(c => ({ id: c.id, rating: '', comments: '' }))
                                });
                                setShowForm(true);
                            }}
                            onDelete={(row) => handleDelete(row.id)}
                            onView={(row) => navigate(`/hiring/step-22/view/${row.id}`)}
                        />
                    </div>
                </div>
            )}

            {/* PRINT VIEW — matches NominationFormPrint style */}
            <div className="hidden print:block bg-white min-h-[297mm] w-full">
                <div className="max-w-[900px] mx-auto print:max-w-full">
                    {/* Header Image */}
                    <div className="mb-4">
                        <img src="/newheader.png" alt="Company Header" className="w-full h-auto object-contain" />
                    </div>

                    <div className="px-[12mm] py-2">
                        {/* Title */}
                        <div className="border-b-2 border-slate-900 pb-1 mb-5 flex justify-between items-end">
                            <h1 className="text-[14px] font-bold text-[#ed7d31] tracking-wider uppercase">PROBATION REVIEW FORM</h1>
                            <span className="text-[10px] font-bold text-slate-600 italic">(To be completed at the end of the probation period)</span>
                        </div>

                        {/* 1. EMPLOYEE INFORMATION */}
                        <section className="mb-5">
                            <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">Employee Information</h3>
                            <div className="space-y-2 px-1">
                                <div className="grid grid-cols-2 gap-x-12 gap-y-2">
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap w-36">Employee Name:</span>
                                        <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{formData.candidateName}</span>
                                    </div>
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap w-24">Unique ID:</span>
                                        <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{formData.uniqueId}</span>
                                    </div>
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap w-36">Department:</span>
                                        <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{formData.department}</span>
                                    </div>
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap w-24">Designation:</span>
                                        <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{formData.designation}</span>
                                    </div>
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap w-36">Joining Date:</span>
                                        <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{formData.joiningDate}</span>
                                    </div>
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap w-24">Review Date:</span>
                                        <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{formData.reviewDate}</span>
                                    </div>
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900 col-span-2">
                                        <span className="whitespace-nowrap w-36">Reporting Manager:</span>
                                        <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{formData.reportingManager}</span>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* 2. PERFORMANCE EVALUATION */}
                        <section className="mb-5">
                            <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">Performance Evaluation</h3>
                            <div className="space-y-3 px-1">
                                {EVALUATION_CRITERIA.map((criterion, idx) => (
                                    <div key={criterion.id} className="space-y-1">
                                        <div className="flex items-start justify-between">
                                            <div className="max-w-[55%]">
                                                <h4 className="text-[11px] font-bold text-slate-900">{criterion.id}. {criterion.title}</h4>
                                                <p className="text-[9.5px] italic text-slate-600">{criterion.description}</p>
                                            </div>
                                            <div className="flex gap-4">
                                                {(criterion.id === 7 ? COMPLIANCE_RATINGS : RATINGS).map(rate => (
                                                    <div key={rate} className="flex items-center gap-1.5 shrink-0">
                                                        <div className={cn("w-3.5 h-3.5 border border-black flex items-center justify-center", formData.evaluations[idx]?.rating === rate && "bg-black")}>
                                                            {formData.evaluations[idx]?.rating === rate && <div className="w-1.5 h-1.5 bg-white"></div>}
                                                        </div>
                                                        <span className="text-[9.5px] font-medium leading-none">{rate}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="flex gap-2 mt-0.5">
                                            <span className="text-[9.5px] font-bold text-slate-900 whitespace-nowrap">Comments:</span>
                                            <div className="flex-1 border-b border-black min-h-[1.1rem] px-1 data-value text-[9.5px]">
                                                {formData.evaluations[idx]?.comments}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* 3. OVERALL ASSESSMENT */}
                        <section className="mb-4">
                            <h3 className="text-[12px] font-bold text-[#0d3c68] mb-2 uppercase tracking-wide">Overall Assessment</h3>
                            <div className="px-1 space-y-2">
                                <div className="flex gap-6">
                                    {["Exceeds expectations", "Meets expectations", "Needs improvement", "Unsatisfactory"].map(assessment => (
                                        <div key={assessment} className="flex items-center gap-1.5">
                                            <div className={cn("w-3.5 h-3.5 border border-black flex items-center justify-center", formData.overallAssessment === assessment && "bg-black")}>
                                                {formData.overallAssessment === assessment && <div className="w-1.5 h-1.5 bg-white"></div>}
                                            </div>
                                            <span className="text-[9.5px] font-medium">{assessment}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="flex gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap">Overall Remarks:</span>
                                    <div className="flex-1 border-b border-black min-h-[1.2rem] px-1 data-value text-[9.5px]">{formData.overallRemarks}</div>
                                </div>
                            </div>
                        </section>

                        {/* 4. FINAL RECOMMENDATION */}
                        <section className="mb-4">
                            <h3 className="text-[12px] font-bold text-[#0d3c68] mb-2 uppercase tracking-wide">Final Recommendation</h3>
                            <div className="px-1 space-y-2">
                                <div className="flex gap-8">
                                    {["Confirm Employment", "Extend Probation", "Terminate Employment"].map(rec => (
                                        <div key={rec} className="flex items-center gap-1.5">
                                            <div className={cn("w-3.5 h-3.5 border border-black flex items-center justify-center", formData.finalRecommendation === rec && "bg-black")}>
                                                {formData.finalRecommendation === rec && <div className="w-1.5 h-1.5 bg-white"></div>}
                                            </div>
                                            <span className="text-[9.5px] font-medium">{rec}</span>
                                        </div>
                                    ))}
                                </div>
                                {formData.finalRecommendation === "Extend Probation" && (
                                    <div className="flex gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap">Duration:</span>
                                        <div className="w-32 border-b border-black px-1 data-value text-[9.5px]">{formData.extensionDuration}</div>
                                    </div>
                                )}
                                <div className="flex gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap">Comments:</span>
                                    <div className="flex-1 border-b border-black min-h-[1.2rem] px-1 data-value text-[9.5px]">{formData.recommendationComments}</div>
                                </div>
                            </div>
                        </section>

                        {/* 5. EMPLOYEE ACKNOWLEDGEMENT */}
                        <section className="mb-4">
                            <h3 className="text-[12px] font-bold text-slate-900 mb-1 uppercase tracking-wide">Employee Acknowledgement</h3>
                            <p className="text-[9.5px] italic text-slate-700 mb-4 px-1">
                                I acknowledge that this probation review has been discussed with me and I understand the feedback shared.
                            </p>
                            <div className="grid grid-cols-2 gap-x-12 px-1 mb-6">
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-48">Employee Name & Signature:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{formData.candidateName}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-12">Date:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{formData.employeeAckDate}</span>
                                </div>
                            </div>

                            {/* Manager & HR Approval */}
                            <div className="border-t border-black pt-3 mt-2">
                                <h3 className="text-[12px] font-bold text-slate-900 mb-4 uppercase tracking-wide">Manager & HR Approval</h3>
                                <div className="space-y-5 px-1">
                                    <div className="grid grid-cols-2 gap-x-12">
                                        <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                            <span className="whitespace-nowrap w-48">Reporting Manager Name:</span>
                                            <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{formData.reportingManager}</span>
                                        </div>
                                        <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                            <span className="whitespace-nowrap w-12">Date:</span>
                                            <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{formData.reportingManagerDate}</span>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-x-12">
                                        <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                            <span className="whitespace-nowrap w-48">HR Name & Signature:</span>
                                            <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{formData.hrName}</span>
                                        </div>
                                        <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                            <span className="whitespace-nowrap w-12">Date:</span>
                                            <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{formData.hrDate}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* NOTE */}
                        <section className="mt-4">
                            <p className="text-[9.5px] font-bold text-slate-900 mb-0.5">Note</p>
                            <p className="text-[9px] leading-snug text-slate-700 italic">
                                This review is conducted as per Company HR policy. Confirmation, extension, or termination shall be governed strictly by Company rules and applicable laws. This document does not override the Appointment Letter or Employment Agreement.
                            </p>
                        </section>
                    </div>
                </div>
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
                @media print {
                    @page { size: A4; margin: 0; }
                    body { margin: 0; padding: 0; -webkit-print-color-adjust: exact; }
                    .no-print { display: none !important; }
                    .data-value {
                        font-family: 'Calibri', 'Inter', 'Segoe UI', sans-serif !important;
                        font-weight: 600 !important;
                    }
                }
            `}</style>
        </div>
    );
}

export default Step22ProbationReview;
