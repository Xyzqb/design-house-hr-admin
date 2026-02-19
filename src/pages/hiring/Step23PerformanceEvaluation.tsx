import { useState } from 'react';
import { ClipboardList, Save, RotateCcw, Plus, Search, FileText, ChevronDown } from 'lucide-react';
import { FormField, FormInput, FormSelect, FormTextarea } from '@/components/common/FormComponents';
import { PageHeader } from '@/components/common/PageHeader';
import { PrintButton } from '@/components/common/PrintButton';
import { PrintHeader } from '@/components/common/PrintHeader';
import { DataTable } from '@/components/common/DataTable';
import { DEPARTMENTS } from '@/utils/constants';
import { showSuccessAlert, showErrorAlert } from '@/utils/alerts';
import { cn } from '@/lib/utils';
import { performanceEvaluationApi } from '@/lib/api';
import { useNavigate } from 'react-router-dom';

// Rating Options
const RATING_OPTIONS = [
    { value: '1', label: '1 - Unsatisfactory' },
    { value: '2', label: '2 - Needs Improvement' },
    { value: '3', label: '3 - Good' },
    { value: '4', label: '4 - Very Good' },
    { value: '5', label: '5 - Outstanding' },
];

const KPA_SECTIONS = [
    {
        id: 'job_knowledge',
        title: '1. Job Knowledge & Technical Skills',
        criteria: [
            { id: 'jk_role_understanding', label: 'Understanding of role & responsibilities' },
            { id: 'jk_technical_knowledge', label: 'Technical / functional knowledge' },
            { id: 'jk_quality', label: 'Accuracy & quality of work' },
            { id: 'jk_prob_solving', label: 'Ability to solve problems' },
        ]
    },
    {
        id: 'work_performance',
        title: '2. Work Performance & Productivity',
        criteria: [
            { id: 'wp_timely_completion', label: 'Timely completion of tasks' },
            { id: 'wp_achievement', label: 'Achievement of targets / KPIs' },
            { id: 'wp_workload', label: 'Ability to handle workload' },
            { id: 'wp_initiative', label: 'Initiative & ownership' },
        ]
    },
    {
        id: 'communication',
        title: '3. Communication & Teamwork',
        criteria: [
            { id: 'ct_communication', label: 'Communication skills (verbal/written)' },
            { id: 'ct_coordination', label: 'Coordination with team members' },
            { id: 'ct_reporting', label: 'Reporting & documentation' },
            { id: 'ct_behaviour', label: 'Professional behaviour' },
        ]
    },
    {
        id: 'discipline',
        title: '4. Discipline & Work Ethics',
        criteria: [
            { id: 'dw_punctuality', label: 'Punctuality & attendance' },
            { id: 'dw_compliance', label: 'Compliance with company policies' },
            { id: 'dw_integrity', label: 'Integrity & confidentiality' },
            { id: 'dw_respect', label: 'Respect towards seniors/colleagues' },
        ]
    },
    {
        id: 'learning',
        title: '5. Learning & Adaptability',
        criteria: [
            { id: 'la_willingness', label: 'Willingness to learn' },
            { id: 'la_adaptability', label: 'Adaptability to change' },
            { id: 'la_feedback', label: 'Acceptance of feedback' },
            { id: 'la_upgradation', label: 'Skill upgradation efforts' },
        ]
    }
];

export function Step23PerformanceEvaluation() {
    const [showForm, setShowForm] = useState(false);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        // EMPLOYEE INFORMATION
        employeeName: '',
        employeeId: '',
        department: '',
        designation: '',
        joiningDate: '',
        reviewPeriod: '',
        reportingManager: '',
        dateOfEvaluation: '',

        // RATINGS & REMARKS
        ratings: {} as Record<string, string>,
        remarks: {} as Record<string, string>,
        ratingScaleDefinitions: {
            '5': 'Consistently exceeds all expectations. Demonstrates exceptional skills, leadership, initiative, and delivers results of the highest quality with minimal supervision.',
            '4': 'Frequently exceeds expectations. Shows strong competency, reliability, and contributes positively beyond assigned responsibilities.',
            '3': 'Consistently meets job requirements and performance standards. Performs duties effectively and reliably as per role expectations.',
            '2': 'Performance occasionally falls short of expectations. Improvement required in specific areas; guidance and closer supervision needed.',
            '1': 'Performance does not meet job requirements. Shows consistent gaps in skills, quality, or behaviour; immediate corrective action required.',
        } as Record<string, string>,

        // OVERALL SUMMARY
        overallRating: '',
        strengths: '',
        areasOfImprovement: '',

        // SIGNATURES
        employeeSignatureDate: '',
        managerSignatureDate: '',
    });

    const [loading, setLoading] = useState(false);
    const [records, setRecords] = useState<any[]>([]);
    const [editingId, setEditingId] = useState<string | null>(null);

    const fetchData = async () => {
        try {
            setLoading(true);
            const data = await performanceEvaluationApi.getAll();
            setRecords(data);
        } catch (error) {
            console.error('Error fetching records:', error);
            showErrorAlert('Error', 'Failed to fetch records');
        } finally {
            setLoading(false);
        }
    };

    // Fetch data on mount
    useState(() => {
        fetchData();
    });

    const handleChange = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleRatingChange = (id: string, value: string) => {
        setFormData((prev) => ({
            ...prev,
            ratings: { ...prev.ratings, [id]: value }
        }));
    };

    const handleRemarkChange = (id: string, value: string) => {
        setFormData((prev) => ({
            ...prev,
            remarks: { ...prev.remarks, [id]: value }
        }));
    };

    const handleRatingScaleChange = (id: string, value: string) => {
        setFormData((prev) => ({
            ...prev,
            ratingScaleDefinitions: { ...prev.ratingScaleDefinitions, [id]: value }
        }));
    };

    const handleReset = () => {
        setEditingId(null);
        setFormData({
            employeeName: '',
            employeeId: '',
            department: '',
            designation: '',
            joiningDate: '',
            reviewPeriod: '',
            reportingManager: '',
            dateOfEvaluation: '',
            ratings: {},
            remarks: {},
            ratingScaleDefinitions: {
                '5': 'Consistently exceeds all expectations. Demonstrates exceptional skills, leadership, initiative, and delivers results of the highest quality with minimal supervision.',
                '4': 'Frequently exceeds expectations. Shows strong competency, reliability, and contributes positively beyond assigned responsibilities.',
                '3': 'Consistently meets job requirements and performance standards. Performs duties effectively and reliably as per role expectations.',
                '2': 'Performance occasionally falls short of expectations. Improvement required in specific areas; guidance and closer supervision needed.',
                '1': 'Performance does not meet job requirements. Shows consistent gaps in skills, quality, or behaviour; immediate corrective action required.',
            },
            overallRating: '',
            strengths: '',
            areasOfImprovement: '',
            employeeSignatureDate: '',
            managerSignatureDate: '',
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setLoading(true);
            if (editingId) {
                await performanceEvaluationApi.update(editingId, formData);
                showSuccessAlert('Evaluation Updated', 'Performance evaluation has been updated successfully.');
            } else {
                await performanceEvaluationApi.create(formData);
                showSuccessAlert('Evaluation Saved', 'Performance evaluation has been recorded successfully.');
            }
            setShowForm(false);
            handleReset();
            fetchData();
        } catch (error) {
            console.error('Error saving evaluation:', error);
            showErrorAlert('Error', 'Failed to save evaluation');
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (record: any) => {
        setEditingId(record._id);
        setFormData({
            ...record,
            // Ensure maps are properly initialized if missing
            ratings: record.ratings || {},
            remarks: record.remarks || {},
            ratingScaleDefinitions: record.ratingScaleDefinitions || {
                '5': 'Consistently exceeds all expectations. Demonstrates exceptional skills, leadership, initiative, and delivers results of the highest quality with minimal supervision.',
                '4': 'Frequently exceeds expectations. Shows strong competency, reliability, and contributes positively beyond assigned responsibilities.',
                '3': 'Consistently meets job requirements and performance standards. Performs duties effectively and reliably as per role expectations.',
                '2': 'Performance occasionally falls short of expectations. Improvement required in specific areas; guidance and closer supervision needed.',
                '1': 'Performance does not meet job requirements. Shows consistent gaps in skills, quality, or behaviour; immediate corrective action required.',
            }
        });
        setShowForm(true);
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this record?')) {
            try {
                setLoading(true);
                await performanceEvaluationApi.delete(id);
                showSuccessAlert('Deleted', 'Record deleted successfully');
                fetchData();
            } catch (error) {
                console.error('Error deleting record:', error);
                showErrorAlert('Error', 'Failed to delete record');
            } finally {
                setLoading(false);
            }
        }
    };

    const handleStatusChange = async (id: string, newStatus: string) => {
        try {
            await performanceEvaluationApi.update(id, { status: newStatus });
            fetchData();
            showSuccessAlert('Status Updated', 'Record status has been updated successfully.');
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to update status');
        }
    };

    const deptOptions = DEPARTMENTS.map(dept => ({ value: dept, label: dept }));

    return (
        <div className="page-container bg-slate-50/50 min-h-full pb-10">
            <PageHeader
                title="PERFORMANCE EVALUATION"
                rightElement={
                    <div className="flex items-center gap-2">
                        {!showForm && (
                            <button
                                onClick={() => setShowForm(true)}
                                className="btn btn-sm bg-green-700 text-white hover:bg-green-800 rounded-[2px] font-bold h-8 px-4 flex items-center gap-2"
                            >
                                <Plus className="h-4 w-4" />
                                <span>NEW EVALUATION</span>
                            </button>
                        )}
                        <PrintButton />
                    </div>
                }
            />

            <PrintHeader title="EMPLOYEE PERFORMANCE EVALUATION SHEET" subtitle="(For Annual/ Half-Yearly / Probation Review)" />

            {showForm ? (
                <div className="section-card shadow-sm border-slate-200 overflow-hidden">
                    {/* FORM HEADER */}
                    <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                        <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                            <ClipboardList className="h-4 w-4 text-[#0d3c68]" />
                            Performance Evaluation Sheet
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

                            {/* SECTION A: EMPLOYEE INFORMATION */}
                            <div className="space-y-4">
                                <h3 className="text-sm font-bold text-[#0d3c68] border-b border-slate-200 pb-1 mb-3">
                                    A. Employee Information
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                                    <FormField label="Employee Name:" required>
                                        <FormInput value={formData.employeeName} onChange={(e) => handleChange('employeeName', e.target.value)} required />
                                    </FormField>
                                    <FormField label="Unique ID (if issued):">
                                        <FormInput value={formData.employeeId} onChange={(e) => handleChange('employeeId', e.target.value)} />
                                    </FormField>
                                    <FormField label="Department:" required>
                                        <FormSelect options={deptOptions} value={formData.department} onChange={(e) => handleChange('department', e.target.value)} required />
                                    </FormField>
                                    <FormField label="Designation:" required>
                                        <FormInput value={formData.designation} onChange={(e) => handleChange('designation', e.target.value)} required />
                                    </FormField>
                                    <FormField label="Joining Date:" required>
                                        <FormInput type="date" value={formData.joiningDate} onChange={(e) => handleChange('joiningDate', e.target.value)} required />
                                    </FormField>
                                    <FormField label="Review Period:" required>
                                        <FormInput value={formData.reviewPeriod} onChange={(e) => handleChange('reviewPeriod', e.target.value)} placeholder="e.g. Jan 2025 - Dec 2025" required />
                                    </FormField>
                                    <FormField label="Reporting Manager:" required>
                                        <FormInput value={formData.reportingManager} onChange={(e) => handleChange('reportingManager', e.target.value)} required />
                                    </FormField>
                                    <FormField label="Date of Evaluation:" required>
                                        <FormInput type="date" value={formData.dateOfEvaluation} onChange={(e) => handleChange('dateOfEvaluation', e.target.value)} required />
                                    </FormField>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-sm font-bold text-[#0d3c68] border-b border-slate-200 pb-1 mb-3">
                                    B. Performance Rating Scale
                                </h3>
                                <div className="bg-slate-50 p-4 rounded border border-slate-100 mb-2">
                                    <p className="text-xs font-medium italic text-slate-700">
                                        This rating scale is used to evaluate the employee’s overall performance against defined responsibilities, targets, and behavioural expectations.
                                    </p>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full border-collapse">
                                        <thead>
                                            <tr className="bg-slate-50/80">
                                                <th className="border border-slate-200 px-3 py-2 text-left text-[11px] font-bold text-[#0d3c68] uppercase w-40">Rating Score</th>
                                                <th className="border border-slate-200 px-3 py-2 text-left text-[11px] font-bold text-[#0d3c68] uppercase">Performance Description</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {RATING_OPTIONS.slice().reverse().map((option) => (
                                                <tr key={option.value} className="hover:bg-slate-50 transition-colors">
                                                    <td className="border border-slate-200 px-3 py-2 text-[12px] font-bold text-[#0d3c68]">
                                                        {option.label}
                                                    </td>
                                                    <td className="border border-slate-200 px-2 py-1">
                                                        <FormTextarea
                                                            value={formData.ratingScaleDefinitions[option.value] || ''}
                                                            onChange={(e) => handleRatingScaleChange(option.value, e.target.value)}
                                                            className="h-12 text-[12px] py-1 min-h-[48px]"
                                                            placeholder={`Enter description for ${option.label}`}
                                                        />
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* SECTION C: KPA EVALUATION */}
                            <div className="space-y-6">
                                <h3 className="text-sm font-bold text-[#0d3c68] border-b border-slate-200 pb-1 mb-3">
                                    C. Key Performance Areas (KPA) Evaluation
                                </h3>

                                {KPA_SECTIONS.map((section) => (
                                    <div key={section.id} className="space-y-2">
                                        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide bg-slate-100 px-2 py-1 rounded">
                                            {section.title}
                                        </h4>
                                        <div className="overflow-x-auto">
                                            <table className="w-full border-collapse">
                                                <thead>
                                                    <tr className="bg-slate-50/80">
                                                        <th className="border border-slate-200 px-3 py-2 text-left text-[11px] font-bold text-[#0d3c68] uppercase w-1/2">Criteria</th>
                                                        <th className="border border-slate-200 px-3 py-2 text-left text-[11px] font-bold text-[#0d3c68] uppercase w-40">Rating (1-5)</th>
                                                        <th className="border border-slate-200 px-3 py-2 text-left text-[11px] font-bold text-[#0d3c68] uppercase">Remarks</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {section.criteria.map((item) => (
                                                        <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                                                            <td className="border border-slate-200 px-3 py-2 text-[12px] font-medium text-slate-700">
                                                                {item.label}
                                                            </td>
                                                            <td className="border border-slate-200 px-2 py-1">
                                                                <FormSelect
                                                                    value={formData.ratings[item.id] || ''}
                                                                    onChange={(e) => handleRatingChange(item.id, e.target.value)}
                                                                    options={RATING_OPTIONS}
                                                                    className="h-8 text-[12px]"
                                                                />
                                                            </td>
                                                            <td className="border border-slate-200 px-2 py-1">
                                                                <FormInput
                                                                    value={formData.remarks[item.id] || ''}
                                                                    onChange={(e) => handleRemarkChange(item.id, e.target.value)}
                                                                    className="h-8 text-[12px]"
                                                                    placeholder="Optional remarks"
                                                                />
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* SECTION D: OVERALL SUMMARY */}
                            <div className="space-y-4">
                                <h3 className="text-sm font-bold text-[#0d3c68] border-b border-slate-200 pb-1 mb-3">
                                    D. Overall Performance Summary
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <FormField label="Overall Performance Rating:" className="md:col-span-2">
                                        <FormSelect
                                            value={formData.overallRating}
                                            onChange={(e) => handleChange('overallRating', e.target.value)}
                                            options={RATING_OPTIONS}
                                            className="max-w-xs"
                                        />
                                    </FormField>
                                    <FormField label="Strengths:">
                                        <FormTextarea rows={3} value={formData.strengths} onChange={(e) => handleChange('strengths', e.target.value)} placeholder="Key strengths observed..." />
                                    </FormField>
                                    <FormField label="Areas of Improvement:">
                                        <FormTextarea rows={3} value={formData.areasOfImprovement} onChange={(e) => handleChange('areasOfImprovement', e.target.value)} placeholder="Areas that need development..." />
                                    </FormField>
                                </div>
                            </div>

                            {/* SECTION E: TRAINING / DEVELOPMENT NEEDS */}
                            <div className="space-y-4 pt-2">
                                <h3 className="text-sm font-bold text-[#0d3c68] border-b border-slate-200 pb-1 mb-3">
                                    E. Training / Development Needs
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    {[
                                        'Technical Training',
                                        'Process / SOP Training',
                                        'Communication Skills',
                                        'Sales / Negotiation Skills',
                                        'Leadership Development'
                                    ].map((item) => (
                                        <label key={item} className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                className="w-4 h-4 rounded border-slate-300 text-[#0d3c68] focus:ring-[#0d3c68]"
                                            // Handle checkbox change logic here if needed
                                            />
                                            <span className="text-xs text-slate-700 font-medium">{item}</span>
                                        </label>
                                    ))}
                                    <div className="flex items-center gap-2 md:col-span-3">
                                        <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-[#0d3c68] focus:ring-[#0d3c68]" />
                                        <span className="text-xs text-slate-700 font-medium whitespace-nowrap">Other (Specify):</span>
                                        <FormInput className="h-7 text-xs" placeholder="Specify other training needs" />
                                    </div>
                                </div>
                            </div>

                            {/* SECTION F: MANAGER'S FINAL RECOMMENDATION */}
                            <div className="space-y-4 pt-2">
                                <h3 className="text-sm font-bold text-[#0d3c68] border-b border-slate-200 pb-1 mb-3">
                                    F. Manager’s Final Recommendation
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    {[
                                        'Confirm Employment',
                                        'Extend Probation',
                                        'Salary Increment Recommended',
                                        'Role Enhancement',
                                        'Performance Improvement Plan (PIP)',
                                        'No Change at Present'
                                    ].map((item) => (
                                        <label key={item} className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                className="w-4 h-4 rounded border-slate-300 text-[#0d3c68] focus:ring-[#0d3c68]"
                                            // Handle checkbox change logic here if needed
                                            />
                                            <span className="text-xs text-slate-700 font-medium">{item}</span>
                                        </label>
                                    ))}
                                </div>
                                <div className="pt-2">
                                    <FormField label="Comments:">
                                        <FormTextarea rows={3} placeholder="Additional comments..." />
                                    </FormField>
                                </div>
                            </div>

                            {/* SECTION G: EMPLOYEE COMMENTS */}
                            <div className="space-y-4 pt-2">
                                <h3 className="text-sm font-bold text-[#0d3c68] border-b border-slate-200 pb-1 mb-3">
                                    G. Employee Comments (Optional)
                                </h3>
                                <FormField label="Employee’s feedback or clarification (if any):">
                                    <FormTextarea rows={3} placeholder="Enter employee feedback..." />
                                </FormField>
                            </div>

                            {/* ACKNOWLEDGEMENT & SIGNATURES */}
                            <div className="space-y-6 pt-6 border-t-2 border-slate-200 mt-6 page-break-inside-avoid">
                                <h3 className="text-sm font-bold text-[#0d3c68] mb-2">
                                    Employee Acknowledgement
                                </h3>
                                <p className="text-xs text-slate-600 italic mb-6">
                                    I acknowledge that this probation/performance review has been discussed with me and I understand the feedback shared.
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                                    {/* Employee Signature */}
                                    <div className="flex items-end gap-4">
                                        <div className="flex-1 border-b border-black pb-1">
                                            <span className="text-xs font-bold text-slate-800">Employee Name & Signature:</span>
                                        </div>
                                        <div className="w-32 border-b border-black pb-1">
                                            <span className="text-xs font-bold text-slate-800">Date:</span>
                                            <input type="date" className="border-none bg-transparent h-5 text-xs p-0 focus:ring-0 w-full" />
                                        </div>
                                    </div>

                                    {/* Manager & HR Approval Header (Empty column for layout or specific content) */}
                                    <div className="md:col-span-2 text-sm font-bold text-[#0d3c68] border-b border-slate-200 pb-1 mt-2">
                                        Manager & HR Approval
                                    </div>

                                    {/* Reporting Manager */}
                                    <div className="flex items-end gap-4">
                                        <div className="flex-1 border-b border-black pb-1">
                                            <span className="text-xs font-bold text-slate-800">Reporting Manager Name:</span>
                                            <input type="text" className="border-none bg-transparent h-5 text-xs p-0 focus:ring-0 w-full ml-2" />
                                        </div>
                                        <div className="w-32 border-b border-black pb-1">
                                            <span className="text-xs font-bold text-slate-800">Date:</span>
                                            <input type="date" className="border-none bg-transparent h-5 text-xs p-0 focus:ring-0 w-full" />
                                        </div>
                                    </div>

                                    {/* HR Signature */}
                                    <div className="flex items-end gap-4">
                                        <div className="flex-1 border-b border-black pb-1">
                                            <span className="text-xs font-bold text-slate-800">HR Name & Signature:</span>
                                        </div>
                                        <div className="w-32 border-b border-black pb-1">
                                            <span className="text-xs font-bold text-slate-800">Date:</span>
                                            <input type="date" className="border-none bg-transparent h-5 text-xs p-0 focus:ring-0 w-full" />
                                        </div>
                                    </div>
                                </div>

                                {/* NOTES */}
                                <div className="bg-slate-50 p-4 rounded border border-slate-100 mt-6">
                                    <p className="text-xs font-bold text-slate-900 mb-1">Note</p>
                                    <ul className="list-disc pl-4 text-[10px] text-slate-600 space-y-1">
                                        <li>This evaluation is confidential.</li>
                                        <li>Ratings are based on observed performance and documented records.</li>
                                        <li>This form may be used for appraisal, confirmation, promotion, or disciplinary decisions.</li>
                                    </ul>
                                </div>
                            </div>

                            {/* FORM FOOTER */}
                            <div className="flex flex-col sm:flex-row justify-end items-center bg-slate-50/50 -mx-4 -mb-4 px-5 py-3 border-t border-slate-100 mt-6 gap-2">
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
                                    SAVE EVALUATION
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            ) : (
                /* DATA TABLE VIEW */
                <div className="section-card no-print">
                    <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                        <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                            <FileText className="h-4 w-4 text-[#0d3c68]" />
                            Evaluation Records
                        </h2>
                    </div>

                    <div className="p-0 border-t-0">
                        <div className="toolbar px-5 py-3 bg-slate-50/30 flex items-center justify-between border-b border-slate-100">
                            <div className="search-input flex-1 max-w-sm">
                                <Search className="h-4 w-4 text-slate-400" />
                                <input
                                    type="text"
                                    className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-slate-400"
                                    placeholder="Search employees..."
                                />
                            </div>
                            <div className="text-xs text-slate-500 font-medium">
                                Showing {records.length} of {records.length} records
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
                                { key: 'employeeName', label: 'Employee Name', width: '200px' },
                                { key: 'department', label: 'Department', width: '150px' },
                                { key: 'designation', label: 'Designation', width: '150px' },
                                { key: 'reviewPeriod', label: 'Review Period', width: '150px' },
                                { key: 'overallRating', label: 'Rating', width: '100px', align: 'center' },
                                {
                                    key: 'status',
                                    label: 'Status',
                                    width: '130px',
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
                                                onClick={(e) => e.stopPropagation()}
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
                            data={records}
                            onEdit={handleEdit}
                            onDelete={(id) => handleDelete(id)}
                            onView={(row) => navigate(`/performance-evaluation/print/${row._id}`)}
                            // onView={() => { }}
                        />
                    </div>
                </div>
            )}
            {/* PRINT ONLY STYLING */}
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
                    .section-card { box-shadow: none !important; border: 1px solid #e2e8f0 !important; }
                    .bg-[#0d3c68] { background-color: #0d3c68 !important; -webkit-print-color-adjust: exact; }
                    .text-white { color: white !important; }
                    .border-slate-200 { border-color: #e2e8f0 !important; }
                    .bg-slate-50 { background-color: #f8fafc !important; }
                    .btn, .no-print { display: none !important; }
                }
            `}</style>
        </div>
    );
}
