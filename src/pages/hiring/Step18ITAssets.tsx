import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Laptop, Save, RotateCcw, Plus, Search, ClipboardList, CheckCircle2, Mail, Shield, Wrench, FileText, CheckSquare, Loader2, ChevronDown, Eye, Printer, Trash2, Edit } from 'lucide-react';
import { FormField, FormInput, FormSelect } from '@/components/common/FormComponents';
import { PageHeader } from '@/components/common/PageHeader';
import { PrintButton } from '@/components/common/PrintButton';
import { PrintHeader } from '@/components/common/PrintHeader';
import { DataTable } from '@/components/common/DataTable';
import { showSuccessAlert, showErrorAlert, showDeleteConfirmation } from '@/utils/alerts';
import { cn } from '@/lib/utils';
import { DEPARTMENTS } from '@/utils/constants';
import { itAssetsApi } from '@/lib/api';

export function Step18ITAssets() {
    const navigate = useNavigate();
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [records, setRecords] = useState<any[]>([]);
    const [selectedRecordId, setSelectedRecordId] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        // 1. EMPLOYEE INFO
        candidateName: '',
        uniqueId: '',
        personalEmail: '',
        officialEmail: '',
        mobileNumber: '',

        // 2. IT ACCESS & 3. ACCESS LEVEL
        access_email: [],
        access_system: [],
        access_device: [],
        system_other: '',
        sharedFolder_other: '',
        accessLevel: 'Standard User',
        restrictedRoles: '',
        restrictedRolesDetailed: '',

        // 4. PERSONAL DEVICE
        deviceType: '',
        serialNo: '',
        modelNo: '',
        softwareInstalled: '',
        usePersonalDevice: false,

        // 5. PHYSICAL ASSETS & STATIONERY
        assets: [
            { name: 'Diary / Notebook', desc: '', qty: '1', cond: 'New', remarks: '' },
            { name: 'Pen Set', desc: '', qty: '1', cond: 'New', remarks: '' },
            { name: 'ID Card & Lanyard', desc: '', qty: '1', cond: 'New', remarks: '' },
            { name: 'File Folders', desc: '', qty: '5', cond: 'New', remarks: '' },
            { name: 'Other Items (Specify)', desc: '', qty: '', cond: '', remarks: '' }
        ],

        // 6. IT DEPARTMENT SECTION
        processedBy: '',
        accessCreatedOn: '',
        itemsIssued: {
            laptopNo: '',
            mobileDevice: '',
            socialMediaAccount: '',
            charger: false,
            softwareInstalledIT: false,
            anyOtherIT: '',
            emailAccountCreated: false,
            wifiCredentials: false
        },
        itRemarks: '',

        signatureDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }),
        signaturePlace: 'Mohan Nagar, Ghaziabad',
        date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }),
    });

    const handleChange = (field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleAssetChange = (index: number, field: string, value: string) => {
        const newAssets = [...formData.assets];
        newAssets[index] = { ...newAssets[index], [field]: value };
        setFormData(prev => ({ ...prev, assets: newAssets }));
    };

    const handleReset = () => {
        setFormData({
            candidateName: '',
            uniqueId: '',
            personalEmail: '',
            officialEmail: '',
            mobileNumber: '',
            access_email: [],
            access_system: [],
            access_device: [],
            system_other: '',
            sharedFolder_other: '',
            accessLevel: 'Standard User',
            restrictedRoles: '',
            restrictedRolesDetailed: '',
            deviceType: '',
            serialNo: '',
            modelNo: '',
            softwareInstalled: '',
            usePersonalDevice: false,
            assets: [
                { name: 'Diary / Notebook', desc: '', qty: '1', cond: 'New', remarks: '' },
                { name: 'Pen Set', desc: '', qty: '1', cond: 'New', remarks: '' },
                { name: 'ID Card & Lanyard', desc: '', qty: '1', cond: 'New', remarks: '' },
                { name: 'File Folders', desc: '', qty: '5', cond: 'New', remarks: '' },
                { name: 'Other Items (Specify)', desc: '', qty: '', cond: '', remarks: '' }
            ],
            processedBy: '',
            accessCreatedOn: '',
            itemsIssued: {
                laptopNo: '',
                mobileDevice: '',
                socialMediaAccount: '',
                charger: false,
                softwareInstalledIT: false,
                anyOtherIT: '',
                emailAccountCreated: false,
                wifiCredentials: false
            },
            itRemarks: '',
            signatureDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }),
            signaturePlace: 'Mohan Nagar, Ghaziabad',
            date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }),
        });
    };

    useEffect(() => {
        fetchRecords();
    }, []);

    const fetchRecords = async () => {
        setLoading(true);
        try {
            const data = await itAssetsApi.getAll();
            setRecords(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error fetching IT assets:', error);
            showErrorAlert('Failed to load IT asset records');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (selectedRecordId) {
                await itAssetsApi.update(selectedRecordId, formData);
                showSuccessAlert('IT Assets record updated successfully!');
            } else {
                await itAssetsApi.create(formData);
                showSuccessAlert('IT Assets record saved successfully!');
            }
            setShowForm(false);
            fetchRecords();
            handleReset();
        } catch (error) {
            console.error('Error saving IT assets:', error);
            showErrorAlert('Failed to save IT assets record');
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (record: any) => {
        setFormData(record);
        setSelectedRecordId(record.id || record._id);
        setShowForm(true);
    };

    const handleDelete = async (id: string) => {
        const result = await showDeleteConfirmation();
        if (!result.isConfirmed) return;

        setLoading(true);
        try {
            await itAssetsApi.delete(id);
            showSuccessAlert('Deleted!', 'Record has been deleted.');
            fetchRecords();
        } catch (error) {
            showErrorAlert('Failed to delete record');
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (id: string, newStatus: string) => {
        try {
            setLoading(true);
            await itAssetsApi.updateStatus(id, newStatus);
            setRecords(prev => prev.map(r => r._id === id ? { ...r, status: newStatus } : r));
            showSuccessAlert('Status Updated', `Record status changed to ${newStatus}.`);
        } catch (error: any) {
            showErrorAlert('Error', error.message || 'Failed to update status');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-container bg-slate-50/50 min-h-screen pb-10">
            <PageHeader
                title="IT ASSETS & ACCESS"
                rightElement={
                    <div className="flex items-center gap-2">
                        {!showForm && (
                            <button
                                onClick={() => {
                                    handleReset();
                                    setSelectedRecordId(null);
                                    setShowForm(true);
                                }}
                                className="btn btn-sm bg-green-700 text-white hover:bg-green-800 rounded-[2px] font-bold h-8 px-4 flex items-center gap-2 no-print"
                            >
                                <Plus className="h-4 w-4" />
                                <span>NEW ASSET FORM</span>
                            </button>
                        )}
                    </div>
                }
            />

            {
                showForm ? (
                    /* FORM VIEW */
                    <div className="section-card shadow-sm border-slate-200 overflow-hidden no-print">
                        <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                            <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                                <Laptop className="h-4 w-4 text-[#0d3c68]" />
                                IT Assets / IT Access / Stationery Form (Filled by Recruitment Division)
                            </h2>
                            <button onClick={() => setShowForm(false)} className="text-[11px] font-bold text-red-500 hover:text-red-700 uppercase tracking-tight">
                                Cancel
                            </button>
                        </div>

                        <div className="p-4">
                            <form onSubmit={handleSubmit} className="space-y-6">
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
                                        <FormField label="Unique ID (if issued):">
                                            <FormInput value={formData.uniqueId} onChange={(e) => handleChange('uniqueId', e.target.value)} />
                                        </FormField>
                                        <FormField label="Personal Email:">
                                            <FormInput value={formData.personalEmail} onChange={(e) => handleChange('personalEmail', e.target.value)} />
                                        </FormField>
                                        <FormField label="Official Email ID:">
                                            <FormInput value={formData.officialEmail} onChange={(e) => handleChange('officialEmail', e.target.value)} />
                                        </FormField>
                                        <FormField label="Mobile Number:">
                                            <FormInput value={formData.mobileNumber} onChange={(e) => handleChange('mobileNumber', e.target.value)} />
                                        </FormField>
                                    </div>
                                </div>

                                {/* SECTION 2 & 3 & 4 */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-4">
                                        <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                            <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">2</span>
                                            IT Access
                                        </h3>
                                        <div className="space-y-3">
                                            <div className="p-3 bg-slate-50/50 rounded-sm border border-slate-100">
                                                <label className="text-[10px] font-bold text-slate-500 uppercase block mb-2 font-poppins italic">A. Email & Communication Access</label>
                                                <div className="grid grid-cols-2 gap-2">
                                                    {['Official Email ID', 'Calendar Access', 'Mailing Groups / Distribution Lists', 'Video Conferencing Tools (Meet/Zoom)'].map(opt => (
                                                        <label key={opt} className="flex items-center gap-2 text-xs text-slate-600">
                                                            <input
                                                                type="checkbox"
                                                                checked={formData.access_email.includes(opt)}
                                                                onChange={(e) => {
                                                                    const newVal = e.target.checked
                                                                        ? [...formData.access_email, opt]
                                                                        : formData.access_email.filter(i => i !== opt);
                                                                    handleChange('access_email', newVal);
                                                                }}
                                                                className="rounded-sm border-slate-300 text-[#0d3c68] focus:ring-[#0d3c68]"
                                                            />
                                                            {opt}
                                                        </label>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="p-3 bg-slate-50/50 rounded-sm border border-slate-100">
                                                <label className="text-[10px] font-bold text-slate-500 uppercase block mb-2 font-poppins italic">B. System / Application Access</label>
                                                <div className="grid grid-cols-2 gap-2">
                                                    {['CRM System', 'Finance / Billing Software', 'HRMS / Attendance App', 'Project Management Tools', 'Sales Tools / Lead System', 'Internal Portals / Dashboards', 'Cloud Storage'].map(opt => (
                                                        <label key={opt} className="flex items-center gap-2 text-xs text-slate-600">
                                                            <input
                                                                type="checkbox"
                                                                checked={formData.access_system.includes(opt)}
                                                                onChange={(e) => {
                                                                    const newVal = e.target.checked
                                                                        ? [...formData.access_system, opt]
                                                                        : formData.access_system.filter(i => i !== opt);
                                                                    handleChange('access_system', newVal);
                                                                }}
                                                                className="rounded-sm border-slate-300 text-[#0d3c68] focus:ring-[#0d3c68]"
                                                            />
                                                            {opt}
                                                        </label>
                                                    ))}
                                                    <div className="col-span-2 mt-1">
                                                        <FormField label="Any Other:">
                                                            <FormInput value={formData.system_other} onChange={(e) => handleChange('system_other', e.target.value)} placeholder="Specify other applications..." />
                                                        </FormField>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="p-3 bg-slate-50/50 rounded-sm border border-slate-100">
                                                <label className="text-[10px] font-bold text-slate-500 uppercase block mb-2 font-poppins italic">C. Device & Network Access</label>
                                                <div className="grid grid-cols-2 gap-2">
                                                    {['Laptop / Desktop Assigned', 'Biometric Access', 'Mobile Phone', 'Wi-Fi / Internet Access', 'Charger / Accessories', 'VPN Access'].map(opt => (
                                                        <label key={opt} className="flex items-center gap-2 text-xs text-slate-600">
                                                            <input
                                                                type="checkbox"
                                                                checked={formData.access_device.includes(opt)}
                                                                onChange={(e) => {
                                                                    const newVal = e.target.checked
                                                                        ? [...formData.access_device, opt]
                                                                        : formData.access_device.filter(i => i !== opt);
                                                                    handleChange('access_device', newVal);
                                                                }}
                                                                className="rounded-sm border-slate-300 text-[#0d3c68] focus:ring-[#0d3c68]"
                                                            />
                                                            {opt}
                                                        </label>
                                                    ))}
                                                    <div className="col-span-2 mt-2">
                                                        <FormField label="Shared Folder Access (Specify):">
                                                            <FormInput
                                                                value={formData.sharedFolder_other}
                                                                onChange={(e) => handleChange('sharedFolder_other', e.target.value)}
                                                                placeholder="Specify folders or access details..."
                                                            />
                                                        </FormField>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <div className="space-y-4">
                                            <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                                <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">3</span>
                                                Access Level Required
                                            </h3>
                                            <div className="grid grid-cols-1 gap-4">
                                                <div className="flex gap-4 p-2 bg-slate-50/50 border border-slate-200 rounded-sm">
                                                    {['Basic User', 'Standard User', 'Manager / Admin Access'].map(lvl => (
                                                        <label key={lvl} className="flex items-center gap-2 text-[11px] font-medium text-slate-700">
                                                            <input
                                                                type="radio"
                                                                name="accessLevel"
                                                                checked={formData.accessLevel === lvl}
                                                                onChange={() => handleChange('accessLevel', lvl)}
                                                                className="text-[#0d3c68] focus:ring-[#0d3c68]"
                                                            />
                                                            {lvl}
                                                        </label>
                                                    ))}
                                                </div>
                                                <FormField label="Restricted Access (Confidential Roles):">
                                                    <FormInput
                                                        value={formData.restrictedRolesDetailed}
                                                        onChange={(e) => handleChange('restrictedRolesDetailed', e.target.value)}
                                                        placeholder="Specify roles or restrictions..."
                                                    />
                                                </FormField>
                                            </div>
                                        </div>

                                        <div className="space-y-4 pt-2">
                                            <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                                <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">4</span>
                                                Personal Device Declaration (If applicable)
                                            </h3>
                                            <div className="grid grid-cols-3 gap-3">
                                                <FormField label="Device Type:">
                                                    <FormInput value={formData.deviceType} onChange={(e) => handleChange('deviceType', e.target.value)} />
                                                </FormField>
                                                <FormField label="Serial No.:">
                                                    <FormInput value={formData.serialNo} onChange={(e) => handleChange('serialNo', e.target.value)} />
                                                </FormField>
                                                <FormField label="Model No.:">
                                                    <FormInput value={formData.modelNo} onChange={(e) => handleChange('modelNo', e.target.value)} />
                                                </FormField>
                                                <div className="col-span-3">
                                                    <FormField label="Software Installed:">
                                                        <FormInput value={formData.softwareInstalled} onChange={(e) => handleChange('softwareInstalled', e.target.value)} />
                                                    </FormField>
                                                </div>
                                                <div className="col-span-3 p-3 bg-blue-50/50 border border-blue-100 rounded-sm">
                                                    <label className="flex items-start gap-3 text-[11px] text-blue-900 leading-normal">
                                                        <input
                                                            type="checkbox"
                                                            checked={formData.usePersonalDevice}
                                                            onChange={(e) => handleChange('usePersonalDevice', e.target.checked)}
                                                            className="mt-0.5 rounded-sm border-blue-300 text-[#0d3c68] focus:ring-[#0d3c68]"
                                                        />
                                                        <span>Employee requests to use a personal laptop/mobile for Company work. I understand that personal devices must be checked and cleared by the IT Team before use.</span>
                                                    </label>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* SECTION 5: PHYSICAL ASSETS */}
                                <div className="space-y-4">
                                    <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                        <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">5</span>
                                        Physical Assets & Stationery
                                    </h3>
                                    <div className="border border-slate-200 rounded-sm overflow-hidden bg-white shadow-sm">
                                        <table className="w-full text-left border-collapse">
                                            <thead>
                                                <tr className="bg-slate-50 border-b border-slate-200">
                                                    <th className="px-4 py-2.5 text-[10px] font-bold text-[#0d3c68] uppercase tracking-wider border-r border-slate-200 w-12 text-center">S No.</th>
                                                    <th className="px-4 py-2.5 text-[10px] font-bold text-[#0d3c68] uppercase tracking-wider border-r border-slate-200">Asset Name</th>
                                                    <th className="px-4 py-2.5 text-[10px] font-bold text-[#0d3c68] uppercase tracking-wider border-r border-slate-200">Description</th>
                                                    <th className="px-4 py-2.5 text-[10px] font-bold text-[#0d3c68] uppercase tracking-wider border-r border-slate-200 w-24">Quantity</th>
                                                    <th className="px-4 py-2.5 text-[10px] font-bold text-[#0d3c68] uppercase tracking-wider border-r border-slate-200 w-32">Condition</th>
                                                    <th className="px-4 py-2.5 text-[10px] font-bold text-[#0d3c68] uppercase tracking-wider">Remarks</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-100">
                                                {formData.assets.map((asset, idx) => (
                                                    <tr key={idx} className="hover:bg-slate-50/30 transition-colors">
                                                        <td className="px-4 py-2 border-r border-slate-100 text-[11px] text-center font-medium bg-slate-50/50">{idx + 1}</td>
                                                        <td className="px-4 py-2 border-r border-slate-100 text-[11px] font-bold text-slate-800">{asset.name}</td>
                                                        <td className="px-4 py-2 border-r border-slate-100 p-0">
                                                            <input
                                                                type="text"
                                                                value={asset.desc}
                                                                onChange={(e) => handleAssetChange(idx, 'desc', e.target.value)}
                                                                className="w-full h-full px-4 py-2 border-none bg-transparent focus:ring-1 focus:ring-inset focus:ring-[#0d3c68] text-[11px]"
                                                                placeholder="Model/Specs..."
                                                            />
                                                        </td>
                                                        <td className="px-4 py-2 border-r border-slate-100 p-0">
                                                            <input
                                                                type="number"
                                                                value={asset.qty}
                                                                onChange={(e) => handleAssetChange(idx, 'qty', e.target.value)}
                                                                className="w-full h-full px-4 py-2 border-none bg-transparent focus:ring-1 focus:ring-inset focus:ring-[#0d3c68] text-[11px] text-center"
                                                            />
                                                        </td>
                                                        <td className="px-4 py-2 border-r border-slate-100 p-0">
                                                            <input
                                                                type="text"
                                                                value={asset.cond}
                                                                onChange={(e) => handleAssetChange(idx, 'cond', e.target.value)}
                                                                className="w-full h-full px-4 py-2 border-none bg-transparent focus:ring-1 focus:ring-inset focus:ring-[#0d3c68] text-[11px]"
                                                            />
                                                        </td>
                                                        <td className="px-4 py-2 p-0">
                                                            <input
                                                                type="text"
                                                                value={asset.remarks}
                                                                onChange={(e) => handleAssetChange(idx, 'remarks', e.target.value)}
                                                                className="w-full h-full px-4 py-2 border-none bg-transparent focus:ring-1 focus:ring-inset focus:ring-[#0d3c68] text-[11px]"
                                                            />
                                                        </td>
                                                    </tr>
                                                ))}
                                                <tr className="bg-slate-50/50">
                                                    <td className="px-4 py-2 border-r border-slate-100 text-[11px] text-center font-medium italic text-slate-400">+</td>
                                                    <td colSpan={5} className="px-4 py-2 text-[10px] font-bold text-slate-400 italic">Add more assets if required</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                {/* SECTION 6: IT DEPARTMENT SECTION (FOR IT USE ONLY) */}
                                <div className="space-y-4">
                                    <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                        <span className="bg-orange-600 text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">6</span>
                                        IT Department Section (For IT Use Only)
                                    </h3>
                                    <div className="p-4 bg-orange-50/30 border border-orange-100 rounded-sm space-y-4">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <FormField label="Processed By (IT Staff Name):">
                                                <FormInput value={formData.processedBy} onChange={(e) => handleChange('processedBy', e.target.value)} />
                                            </FormField>
                                            <FormField label="Access Created On (Date):">
                                                <FormInput type="date" value={formData.accessCreatedOn} onChange={(e) => handleChange('accessCreatedOn', e.target.value)} />
                                            </FormField>
                                        </div>
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-bold text-slate-500 uppercase block mb-2">Checklist of Items Issued:</label>
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                <FormField label="Laptop No./Tag:">
                                                    <FormInput value={formData.itemsIssued.laptopNo} onChange={(e) => handleChange('itemsIssued', { ...formData.itemsIssued, laptopNo: e.target.value })} />
                                                </FormField>
                                                <FormField label="Mobile Device / SIM:">
                                                    <FormInput value={formData.itemsIssued.mobileDevice} onChange={(e) => handleChange('itemsIssued', { ...formData.itemsIssued, mobileDevice: e.target.value })} />
                                                </FormField>
                                                <FormField label="Social Media (Admin Access):">
                                                    <FormInput value={formData.itemsIssued.socialMediaAccount} onChange={(e) => handleChange('itemsIssued', { ...formData.itemsIssued, socialMediaAccount: e.target.value })} />
                                                </FormField>
                                            </div>
                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                                {[
                                                    { label: 'Charger & Bag Issued', key: 'charger' },
                                                    { label: 'Standard Software Loaded', key: 'softwareInstalledIT' },
                                                    { label: 'Official Email Account Created', key: 'emailAccountCreated' },
                                                    { label: 'Wi-Fi Credentials Shared', key: 'wifiCredentials' }
                                                ].map(chk => (
                                                    <label key={chk.key} className="flex items-center gap-2 text-[11px] text-slate-700 font-medium">
                                                        <input
                                                            type="checkbox"
                                                            checked={formData.itemsIssued[chk.key]}
                                                            onChange={(e) => handleChange('itemsIssued', { ...formData.itemsIssued, [chk.key]: e.target.checked })}
                                                            className="rounded-sm border-slate-300 text-orange-600 focus:ring-orange-600"
                                                        />
                                                        {chk.label}
                                                    </label>
                                                ))}
                                            </div>
                                            <FormField label="Remarks (if any):">
                                                <textarea
                                                    value={formData.itRemarks}
                                                    onChange={(e) => handleChange('itRemarks', e.target.value)}
                                                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-sm focus:ring-1 focus:ring-orange-500 focus:border-orange-500"
                                                    rows={2}
                                                />
                                            </FormField>
                                        </div>
                                    </div>
                                </div>

                                {/* FORM FOOTER */}
                                <div className="flex flex-col sm:flex-row justify-between items-center bg-slate-50/50 -mx-4 -mb-4 px-5 py-3 border-t border-slate-100 mt-6">
                                    <p className="text-[10px] text-slate-500 font-medium leading-relaxed italic max-w-lg">
                                        I confirm that this record represents an accurate inventory of IT assets and access assigned to the employee.
                                    </p>
                                    <div className="flex items-center gap-2 mt-2 sm:mt-0">
                                        <button type="button" onClick={handleReset} className="group flex items-center gap-2 px-5 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 transition-all rounded-[2px]">
                                            <RotateCcw className="h-3.5 w-3.5 transition-transform group-hover:-rotate-45" />
                                            RESET FORM
                                        </button>
                                        <button type="submit" disabled={loading} className="flex items-center gap-2 px-8 py-2 text-xs font-bold bg-[#0d3c68] text-white hover:bg-[#0a2e50] shadow-md hover:shadow-lg transition-all rounded-[2px] tracking-wide disabled:opacity-50">
                                            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                                            {selectedRecordId ? 'UPDATE ASSETS' : 'SAVE ASSETS'}
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                ) : (
                    /* DATA TABLE VIEW */
                    <div className="section-card shadow-sm border-slate-200 overflow-hidden no-print">
                        <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                            <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                                <ClipboardList className="h-4 w-4 text-[#0d3c68]" />
                                IT Assets & Access Records
                            </h2>

                        </div>
                        <div className="p-0 border-t-0">
                            <div className="toolbar px-5 py-3 bg-slate-50/30 flex items-center justify-between border-b border-slate-100">
                                <div className="search-input flex-1 max-w-sm">
                                    <Search className="h-4 w-4 text-slate-400" />
                                    <input type="text" className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-slate-400" placeholder="Search by name or unique ID..." />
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
                                    { key: 'candidateName', label: 'Employee Name', width: '200px' },
                                    { key: 'uniqueId', label: 'Unique ID', width: '130px' },
                                    {
                                        key: 'officialEmail',
                                        label: 'Official Email',
                                        width: '200px',
                                        render: (val: any) => (
                                            <a href={`mailto:${val}`} className="text-[#0d3c68] hover:underline transition-all block truncate">
                                                {val}
                                            </a>
                                        )
                                    },
                                    { key: 'mobileNumber', label: 'Mobile Number', width: '120px' },
                                    {
                                        key: 'status',
                                        label: 'Status',
                                        width: '100px',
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
                                onDelete={(row: any) => handleDelete(row._id)}
                                onView={(row: any) => navigate(`/hiring/step-18/view/${row._id}`)}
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
                )
            }

        </div>
    );
}

export default Step18ITAssets;
