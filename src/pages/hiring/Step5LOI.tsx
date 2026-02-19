import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Plus, Search, Edit2, Trash2, Eye, Save, RotateCcw, ChevronDown, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { PrintButton } from '@/components/common/PrintButton';
import { DataTable } from '@/components/common/DataTable';
import { FormField, FormInput, FormSelect } from '@/components/common/FormComponents';
import { showSuccessAlert, showErrorAlert, showDeleteConfirmation } from '@/utils/alerts';
import { cn } from '@/lib/utils';
import { loiApi } from '@/lib/api';
import { useAuthStore } from '@/stores/authStore';

export function Step5LOI() {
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
        position: '',
        joiningDate: '',
        reportingTime: '9:30 AM',
        reportingLocation: 'Head Office – Ghaziabad',
        status: 'active'
    });

    useEffect(() => {
        fetchRecords();
    }, []);

    const fetchRecords = async () => {
        try {
            setLoading(true);
            const data = await loiApi.getAll();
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
            position: '',
            joiningDate: '',
            reportingTime: '9:30 AM',
            reportingLocation: 'Head Office – Ghaziabad',
            status: 'active'
        });
        setIsEditing(false);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const { _id, ...submitData } = formData;

            if (isEditing) {
                await loiApi.update(_id, formData);
                showSuccessAlert('Updated', 'LOI has been updated successfully.');
            } else {
                await loiApi.create(submitData);
                showSuccessAlert('Saved', 'Letter of Intent has been recorded successfully.');
            }
            setShowForm(false);
            handleReset();
            fetchRecords();
        } catch (error: any) {
            showErrorAlert('Error', error.message || 'Failed to save LOI');
        }
    };

    const handleEdit = (record: any) => {
        setFormData({
            ...record,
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
                await loiApi.delete(id);
                fetchRecords();
                showSuccessAlert('Deleted', 'Record deleted successfully');
            } catch (error: any) {
                showErrorAlert('Error', error.message || 'Failed to delete record');
            }
        }
    };

    const handleStatusChange = async (id: string, newStatus: string) => {
        try {
            await loiApi.update(id, { status: newStatus });
            fetchRecords();
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to update status');
        }
    };

    const onView = (id: string) => {
        navigate(`/hiring/step-5/view/${id}`);
    };

    const filteredRecords = records.filter(rec =>
        rec.candidateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rec.position.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const columns = [
        {
            key: 'sno',
            label: 'S.No',
            width: '60px',
            align: 'center' as const,
            render: (_: any, __: any, index: number) => (
                <span className="text-slate-500 font-medium">{index + 1}</span>
            )
        },
        { key: 'candidateName', label: 'Candidate Name', width: '200px' },
        { key: 'position', label: 'Position', width: '180px' },
        {
            key: 'joiningDate',
            label: 'Joining Date',
            width: '120px',
            render: (val: any) => val ? new Date(val).toLocaleDateString('en-GB') : 'N/A'
        },
        {
            key: 'status',
            label: 'Status',
            width: '100px',
            align: 'center' as const,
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
    ];

    return (
        <div className="page-container bg-slate-50/50 min-h-full pb-10">
            <PageHeader
                title="LETTER OF INTENT (LOI)"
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
                                <span>NEW LOI ENTRY</span>
                            </button>
                        )}
                    </div>
                }
            />

            {showForm ? (
                <div className="section-card shadow-sm border-slate-200 overflow-hidden">
                    <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                        <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                            <FileText className="h-4 w-4 text-[#0d3c68]" />
                            {isEditing ? 'Edit Letter of Intent' : 'New Letter of Intent'}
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
                            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                                <FormField label="Candidate Name:" required>
                                    <FormInput
                                        value={formData.candidateName}
                                        onChange={(e) => handleChange('candidateName', e.target.value)}
                                        placeholder="Enter full name"
                                        required
                                    />
                                </FormField>
                                <FormField label="Position Selected For:" required>
                                    <FormInput
                                        value={formData.position}
                                        onChange={(e) => handleChange('position', e.target.value)}
                                        placeholder="e.g. Senior Architect"
                                        required
                                    />
                                </FormField>
                                <FormField label="Proposed Joining Date:" required>
                                    <FormInput
                                        type="date"
                                        value={formData.joiningDate}
                                        onChange={(e) => handleChange('joiningDate', e.target.value)}
                                        required
                                    />
                                </FormField>
                                <FormField label="Reporting Time:" required>
                                    <FormInput
                                        value={formData.reportingTime}
                                        onChange={(e) => handleChange('reportingTime', e.target.value)}
                                        placeholder="e.g. 9:30 AM"
                                        required
                                    />
                                </FormField>
                                <FormField label="Reporting Location:" required>
                                    <FormInput
                                        value={formData.reportingLocation}
                                        onChange={(e) => handleChange('reportingLocation', e.target.value)}
                                        placeholder="Enter full address"
                                        required
                                    />
                                </FormField>
                            </div>

                            <div className="flex justify-end items-center gap-3 pt-4 border-t border-slate-100">
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="group flex items-center gap-2 px-5 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 transition-all rounded-[2px]"
                                >
                                    <RotateCcw className="h-3.5 w-3.5 transition-transform group-hover:-rotate-45" />
                                    RESET
                                </button>
                                <button
                                    type="submit"
                                    className="flex items-center gap-2 px-8 py-2 text-xs font-bold bg-[#0d3c68] text-white hover:bg-[#0a2e50] shadow-md hover:shadow-lg transition-all rounded-[2px] tracking-wide"
                                >
                                    <Save className="h-4 w-4" />
                                    {isEditing ? 'UPDATE ENTRY' : 'SAVE ENTRY'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            ) : (
                <div className="section-card no-print">
                    <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                        <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                            <CheckCircle2 className="h-4 w-4 text-[#0d3c68]" />
                            LOI Records
                        </h2>
                    </div>

                    <div className="p-0">
                        <div className="toolbar px-5 py-3 bg-slate-50/30 flex items-center justify-between border-b border-slate-100">
                            <div className="search-input flex-1 max-w-sm">
                                <Search className="h-4 w-4 text-slate-400" />
                                <input
                                    type="text"
                                    className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-slate-400"
                                    placeholder="Search candidate or position..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <div className="text-xs text-slate-500 font-medium">
                                Showing {filteredRecords.length} of {records.length} records
                            </div>
                        </div>

                        <DataTable
                            columns={columns}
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
