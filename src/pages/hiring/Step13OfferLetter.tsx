import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Save, RotateCcw, Plus, Search, ChevronDown, Edit2, Trash2, Eye, MapPin, Calendar, Clock, DollarSign, Briefcase } from 'lucide-react';
import { FormField, FormInput, FormTextarea } from '@/components/common/FormComponents';
import { PageHeader } from '@/components/common/PageHeader';
import { PrintButton } from '@/components/common/PrintButton';
import { PrintHeader } from '@/components/common/PrintHeader';
import { DataTable } from '@/components/common/DataTable';
import { showSuccessAlert, showErrorAlert, showDeleteConfirmation } from '@/utils/alerts';
import { cn } from '@/lib/utils';
import { offerLetterApi } from '@/lib/api';
import { useAuthStore } from '@/stores/authStore';

export default function Step13OfferLetter() {
    // Cache-buster: 2026-02-17-17-30
    const navigate = useNavigate();
    const { user } = useAuthStore();
    const [showForm, setShowForm] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [records, setRecords] = useState<any[]>([]);
    const [searchQuery, setSearchQuery] = useState('');

    const [formData, setFormData] = useState({
        _id: '',
        candidateName: '',
        address: '',
        date: new Date().toISOString().split('T')[0],
        designation: '',
        location: 'Head Office in Ghaziabad',
        monthlyCTC: '',
        annualCTC: '',
        workScheduleDays: 'Monday to Saturday',
        workScheduleTime: '9:30 AM to 6:30 PM',
        joiningDate: '',
        joiningTime: '9:30 AM',
        probationPeriod: 'six (6) months',
        status: 'active'
    });

    useEffect(() => {
        fetchRecords();
    }, []);

    const fetchRecords = async () => {
        try {
            setLoading(true);
            const data = await offerLetterApi.getAll();
            setRecords(data);
        } catch (error: any) {
            showErrorAlert('Error', error.message || 'Failed to fetch offer letters');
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
            address: '',
            date: new Date().toISOString().split('T')[0],
            designation: '',
            location: 'Head Office in Ghaziabad',
            monthlyCTC: '',
            annualCTC: '',
            workScheduleDays: 'Monday to Saturday',
            workScheduleTime: '9:30 AM to 6:30 PM',
            joiningDate: '',
            joiningTime: '9:30 AM',
            probationPeriod: 'six (6) months',
            status: 'active'
        });
        setIsEditing(false);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const { _id, ...submitData } = formData;

            if (isEditing) {
                await offerLetterApi.update(_id, formData);
                showSuccessAlert('Updated', 'Offer Letter has been updated successfully.');
            } else {
                await offerLetterApi.create(submitData);
                showSuccessAlert('Saved', 'Offer Letter has been saved successfully.');
            }
            setShowForm(false);
            handleReset();
            fetchRecords();
        } catch (error: any) {
            showErrorAlert('Error', error.message || 'Failed to save offer letter');
        }
    };

    const handleEdit = (record: any) => {
        setFormData({
            ...record,
            date: record.date ? record.date.split('T')[0] : '',
            joiningDate: record.joiningDate ? record.joiningDate.split('T')[0] : '',
        });
        setIsEditing(true);
        setShowForm(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id: string) => {
        const confirmed = await showDeleteConfirmation();
        if (confirmed) {
            try {
                await offerLetterApi.delete(id);
                fetchRecords();
                showSuccessAlert('Deleted', 'Record deleted successfully');
            } catch (error: any) {
                showErrorAlert('Error', error.message || 'Failed to delete record');
            }
        }
    };

    const handleStatusChange = async (id: string, newStatus: string) => {
        try {
            await offerLetterApi.update(id, { status: newStatus });
            fetchRecords();
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to update status');
        }
    };

    const onView = (id: string) => {
        navigate(`/hiring/step-13/view/${id}`);
    };

    const filteredRecords = records.filter(rec =>
        rec.candidateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rec.designation.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="page-container bg-slate-50/50 min-h-full pb-10">
            <PageHeader
                title="OFFER LETTER"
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
                                <span>NEW OFFER LETTER</span>
                            </button>
                        )}
                        <PrintButton />
                    </div>
                }
            />

            <PrintHeader title="Step 13 - Offer Letter" subtitle="Formal Offer of Employment (Recruitment Division)" />

            {showForm ? (
                <div className="section-card shadow-sm border-slate-200 overflow-hidden">
                    <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                        <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                            <FileText className="h-4 w-4 text-[#0d3c68]" />
                            Offer Letter Form (Recruitment Division)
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
                            <div className="space-y-4">
                                <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                    <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">1</span>
                                    Candidate & Appointment Details
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                                    <FormField label="Candidate Name:" required>
                                        <FormInput value={formData.candidateName} onChange={(e) => handleChange('candidateName', e.target.value)} required placeholder="Full Name" />
                                    </FormField>
                                    <FormField label="Designation:" required>
                                        <FormInput value={formData.designation} onChange={(e) => handleChange('designation', e.target.value)} required placeholder="e.g. Sales Executive" />
                                    </FormField>
                                    <FormField label="Offer Date:" required>
                                        <FormInput type="date" value={formData.date} onChange={(e) => handleChange('date', e.target.value)} required />
                                    </FormField>
                                    <FormField label="Joining Date:" required>
                                        <FormInput type="date" value={formData.joiningDate} onChange={(e) => handleChange('joiningDate', e.target.value)} required />
                                    </FormField>
                                    <FormField label="Joining Time (Reporting):" required>
                                        <FormInput value={formData.joiningTime} onChange={(e) => handleChange('joiningTime', e.target.value)} required placeholder="e.g. 9:30 AM" />
                                    </FormField>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                                    <FormField label="Address:" required className="md:col-span-2">
                                        <FormTextarea rows={2} value={formData.address} onChange={(e) => handleChange('address', e.target.value)} required placeholder="Full Communication Address" />
                                    </FormField>
                                    <FormField label="Work Location:" required className="md:col-span-2">
                                        <FormInput value={formData.location} onChange={(e) => handleChange('location', e.target.value)} required placeholder="e.g. Head Office in Ghaziabad" />
                                    </FormField>
                                    <FormField label="Probation Period:" required>
                                        <FormInput value={formData.probationPeriod} onChange={(e) => handleChange('probationPeriod', e.target.value)} required placeholder="e.g. six (6) months" />
                                    </FormField>
                                </div>
                            </div>

                            <div className="space-y-4 pt-2">
                                <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                    <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">2</span>
                                    Salary & Work Schedule
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                                    <FormField label="Monthly CTC (₹):" required>
                                        <FormInput value={formData.monthlyCTC} onChange={(e) => handleChange('monthlyCTC', e.target.value)} required placeholder="e.g. 28,000" />
                                    </FormField>
                                    <FormField label="Annual CTC (₹):" required>
                                        <FormInput value={formData.annualCTC} onChange={(e) => handleChange('annualCTC', e.target.value)} required placeholder="e.g. 3,36,000" />
                                    </FormField>
                                    <FormField label="Regular Working Days:" required className="md:col-span-1.5">
                                        <FormInput value={formData.workScheduleDays} onChange={(e) => handleChange('workScheduleDays', e.target.value)} required placeholder="e.g. Monday to Saturday" />
                                    </FormField>
                                    <FormField label="Regular Office Hours:" required className="md:col-span-1.5">
                                        <FormInput value={formData.workScheduleTime} onChange={(e) => handleChange('workScheduleTime', e.target.value)} required placeholder="e.g. 9:30 AM to 6:30 PM" />
                                    </FormField>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row justify-between items-center bg-slate-50/50 -mx-4 -mb-4 px-5 py-3 border-t border-slate-100 mt-6">
                                <p className="text-[10px] text-slate-500 font-medium leading-relaxed italic max-w-lg">
                                    Ensure all details accurately reflect the terms discussed with the candidate. The print view will be generated based on these inputs.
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
                                        SAVE OFFER LETTER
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
                            Offer Letter Records
                        </h2>
                    </div>

                    <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-4">
                        <div className="flex-1 max-w-sm relative">
                            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                            <input
                                type="text"
                                className="w-full h-8 pl-9 pr-4 text-[12px] border border-slate-200 rounded-[2px] focus:outline-none focus:ring-1 focus:ring-[#0d3c68] focus:border-[#0d3c68] transition-all"
                                placeholder="Search candidates or designations..."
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
                                { key: 'candidateName', label: 'Candidate Name', width: '200px' },
                                { key: 'designation', label: 'Designation', width: '180px' },
                                {
                                    key: 'monthlyCTC',
                                    label: 'Monthly CTC',
                                    width: '120px',
                                    render: (val: any) => <span className="font-bold">₹{val}</span>
                                },
                                {
                                    key: 'joiningDate',
                                    label: 'Joining Date',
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