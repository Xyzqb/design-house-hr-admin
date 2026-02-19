import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Share2, Save, RotateCcw, Plus, Search, ClipboardList, CheckCircle2, Loader2, ChevronDown, Eye, Printer, Trash2, Edit } from 'lucide-react';
import { FormField, FormInput } from '@/components/common/FormComponents';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTable } from '@/components/common/DataTable';
import { showSuccessAlert, showErrorAlert, showDeleteConfirmation } from '@/utils/alerts';
import { cn } from '@/lib/utils';
import { smEngagementApi } from '@/lib/api';

const SOCIAL_PLATFORMS = ['FB', 'IG', 'LinkedIn', 'X', 'YT'];
const BRANDS = [
    'The Yogshala Clinic', 'Design House India Pvt. Ltd.', 'Namo Gange Wellness', 'Arogya Sangoshthi',
    'Acharya Ji Online', 'Namo Gange Trust', 'Ensis Solution', 'Ensis Home Solution',
    'The Grand Master of Yoga', 'The Yogshala Jobs', 'Namo Gange Farms', 'Vaidhyashala',
    'Ayush Mitra', 'Health & Wellness Expo', 'Vruum India', 'Vruum Partner',
    'Vijay Sharma Official', 'Organic Expo', 'Moksha Voyage', 'Moksha Voyage Partners',
    'Meri Beti Mera Abhiman'
];

export function Step19SMEngagement() {
    const navigate = useNavigate();
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [records, setRecords] = useState<any[]>([]);
    const [selectedRecordId, setSelectedRecordId] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        employeeName: '',
        uniqueId: '',
        department: '',
        designation: '',
        joiningDate: '',
        officialMobileNo: '',
        follows: BRANDS.map(brand => ({
            brandName: brand,
            fb: false,
            ig: false,
            linkedIn: false,
            x: false,
            yt: false
        })),
        signatureDate: new Date().toISOString().split('T')[0],
        hrName: '',
        hrVerificationDate: new Date().toISOString().split('T')[0]
    });

    useEffect(() => {
        fetchRecords();
    }, []);

    const fetchRecords = async () => {
        setLoading(true);
        try {
            const data = await smEngagementApi.getAll();
            setRecords(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error fetching records:', error);
            showErrorAlert('Failed to load records');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleFollowChange = (index: number, platform: string, value: boolean) => {
        const newFollows = [...formData.follows];
        newFollows[index] = { ...newFollows[index], [platform.toLowerCase()]: value };
        setFormData(prev => ({ ...prev, follows: newFollows }));
    };

    const handleReset = () => {
        setFormData({
            employeeName: '',
            uniqueId: '',
            department: '',
            designation: '',
            joiningDate: '',
            officialMobileNo: '',
            follows: BRANDS.map(brand => ({
                brandName: brand,
                fb: false,
                ig: false,
                linkedIn: false,
                x: false,
                yt: false
            })),
            signatureDate: new Date().toISOString().split('T')[0],
            hrName: '',
            hrVerificationDate: new Date().toISOString().split('T')[0]
        });
        setSelectedRecordId(null);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (selectedRecordId) {
                await smEngagementApi.update(selectedRecordId, formData);
                showSuccessAlert('Record updated successfully!');
            } else {
                await smEngagementApi.create(formData);
                showSuccessAlert('Record saved successfully!');
            }
            setShowForm(false);
            fetchRecords();
            handleReset();
        } catch (error) {
            showErrorAlert('Failed to save record');
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (record: any) => {
        setFormData({
            ...record,
            joiningDate: record.joiningDate ? new Date(record.joiningDate).toISOString().split('T')[0] : '',
            signatureDate: record.signatureDate ? new Date(record.signatureDate).toISOString().split('T')[0] : '',
            hrVerificationDate: record.hrVerificationDate ? new Date(record.hrVerificationDate).toISOString().split('T')[0] : ''
        });
        setSelectedRecordId(record.id || record._id);
        setShowForm(true);
    };

    const handleDelete = async (id: string | any) => {
        const result = await showDeleteConfirmation();
        if (!result.isConfirmed) return;

        setLoading(true);
        try {
            await smEngagementApi.delete(id._id || id);
            showSuccessAlert('Deleted!', 'Record has been deleted.');
            fetchRecords();
        } catch (error) {
            showErrorAlert('Failed to delete record');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-container bg-slate-50/50 min-h-screen pb-10">
            <PageHeader
                title="SM-ENGAGEMENT CONFIRMATION"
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
                                <span>NEW CONFIRMATION</span>
                            </button>
                        )}
                    </div>
                }
            />

            {showForm ? (
                <div className="section-card shadow-sm border-slate-200 overflow-hidden no-print">
                    <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                        <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                            <Share2 className="h-4 w-4" />
                            SM-Engagement Confirmation Form
                        </h2>
                        <button onClick={() => setShowForm(false)} className="text-[11px] font-bold text-red-500 hover:text-red-700 uppercase">
                            Cancel
                        </button>
                    </div>

                    <div className="p-4">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-4">
                                <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 uppercase">1. Employee Information</h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <FormField label="Employee Name:" required>
                                        <FormInput value={formData.employeeName} onChange={(e) => handleChange('employeeName', e.target.value)} required />
                                    </FormField>
                                    <FormField label="Unique ID (if issued):">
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
                                    <FormField label="Official Mobile No:">
                                        <FormInput value={formData.officialMobileNo} onChange={(e) => handleChange('officialMobileNo', e.target.value)} />
                                    </FormField>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 uppercase">2. Follow/Subscribe Verification</h3>
                                <div className="border border-slate-200 rounded-sm overflow-hidden bg-white">
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="bg-slate-50 border-b border-slate-200">
                                                <th className="px-4 py-2 text-[10px] font-bold text-[#0d3c68] border-r w-12 text-center uppercase">S.No</th>
                                                <th className="px-4 py-2 text-[10px] font-bold text-[#0d3c68] border-r uppercase">Brand / Page</th>
                                                {SOCIAL_PLATFORMS.map(p => (
                                                    <th key={p} className="px-2 py-2 text-[10px] font-bold text-[#0d3c68] text-center uppercase border-r w-16">{p}</th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {formData.follows.map((follow, idx) => (
                                                <tr key={idx} className="hover:bg-slate-50/50">
                                                    <td className="px-4 py-1.5 border-r text-[11px] text-center font-medium">{idx + 1}</td>
                                                    <td className="px-4 py-1.5 border-r text-[11px] font-bold text-slate-800">{follow.brandName}</td>
                                                    {SOCIAL_PLATFORMS.map(p => (
                                                        <td key={p} className="px-2 py-1.5 border-r text-center">
                                                            <input
                                                                type="checkbox"
                                                                checked={follow[p.toLowerCase()]}
                                                                onChange={(e) => handleFollowChange(idx, p, e.target.checked)}
                                                                className="rounded-sm border-slate-300 text-[#0d3c68] focus:ring-[#0d3c68]"
                                                            />
                                                        </td>
                                                    ))}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <div className="flex justify-end gap-2 mt-6">
                                <button type="button" onClick={handleReset} className="btn bg-red-600 text-white px-5 py-2 text-xs font-bold rounded-[2px]">
                                    RESET
                                </button>
                                <button type="submit" disabled={loading} className="btn bg-[#0d3c68] text-white px-8 py-2 text-xs font-bold rounded-[2px] disabled:opacity-50">
                                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
                                    {selectedRecordId ? 'UPDATE' : 'SAVE'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            ) : (
                <div className="section-card shadow-sm border-slate-200 overflow-hidden no-print">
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
                            { key: 'employeeName', label: 'Employee Name', width: '250px' },
                            { key: 'uniqueId', label: 'Unique ID', width: '150px' },
                            { key: 'department', label: 'Department', width: '180px' },
                            { key: 'designation', label: 'Designation', width: '180px' },
                            { key: 'officialMobileNo', label: 'Official Mobile No', width: '150px' },
                            {
                                key: 'createdAt',
                                label: 'Created On',
                                width: '150px',
                                render: (val: any) => (
                                    <span className="text-slate-500 text-[11px]">
                                        {val ? new Date(val).toLocaleDateString('en-GB') : 'N/A'}
                                    </span>
                                )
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
                                label: 'Last Updated',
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
                        onDelete={handleDelete}
                        onView={(row: any) => navigate(`/hiring/step-19/view/${row._id}`)}
                        loading={loading}
                    />

                    <style>{`
                        .data-table td {
                            white-space: nowrap !important;
                            font-size: 11px !important;
                            padding: 8px 12px !important;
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

export default Step19SMEngagement;
