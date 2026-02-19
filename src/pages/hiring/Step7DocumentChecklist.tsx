import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ClipboardCheck, Save, RotateCcw, Plus, Search, FileText, ChevronDown, Check, Square, PencilLine, ShieldCheck, Printer, Trash2, Eye } from 'lucide-react';
import { FormField, FormInput, FormSelect } from '@/components/common/FormComponents';
import { PageHeader } from '@/components/common/PageHeader';
import { PrintButton } from '@/components/common/PrintButton';
import { DataTable } from '@/components/common/DataTable';
import { DEPARTMENTS } from '@/utils/constants';
import { showSuccessAlert, showErrorAlert, showDeleteConfirmation } from '@/utils/alerts';
import { cn } from '@/lib/utils';
import { documentChecklistApi } from '@/lib/api';
import { useAuthStore } from '@/stores/authStore';

interface DocumentItem {
    id: string;
    name: string;
    submitted: boolean;
    verified: boolean;
    remarks: string;
}

interface DocumentCategory {
    title: string;
    items: DocumentItem[];
}

export function Step7DocumentChecklist() {
    const navigate = useNavigate();
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        employeeName: '',
        designation: '',
        department: '',
        dateOfJoining: '',
        workLocation: 'Mohannagar, Ghaziabad',
        employeeCode: '',
        // Declaration & Verification
        employeeSignatureDate: '',
        hrName: '',
        hrRemarks: '',
        hrSignatureDate: '',
    });

    const [loading, setLoading] = useState(true);
    const [records, setRecords] = useState<any[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const [currentId, setCurrentId] = useState<string | null>(null);

    const INITIAL_CATEGORIES: DocumentCategory[] = [
        {
            title: "1. Identity & Address Proofs",
            items: [
                { id: "id1", name: "Aadhaar Card", submitted: false, verified: false, remarks: "" },
                { id: "id2", name: "PAN Card", submitted: false, verified: false, remarks: "" },
                { id: "id3", name: "Address Proof", submitted: false, verified: false, remarks: "" },
            ]
        },
        {
            title: "2. Educational Certificates",
            items: [
                { id: "ed1", name: "10th Marksheet", submitted: false, verified: false, remarks: "" },
                { id: "ed2", name: "12th Marksheet", submitted: false, verified: false, remarks: "" },
                { id: "ed3", name: "Graduation Degree", submitted: false, verified: false, remarks: "" },
                { id: "ed4", name: "Post-Graduation", submitted: false, verified: false, remarks: "" },
                { id: "ed5", name: "Technical Certificates", submitted: false, verified: false, remarks: "" },
                { id: "ed6", name: "Professional Certificates", submitted: false, verified: false, remarks: "" },
            ]
        },
        {
            title: "3. Previous Employment Documents",
            items: [
                { id: "em1", name: "Experience Letters", submitted: false, verified: false, remarks: "" },
                { id: "em2", name: "Relieving Letter", submitted: false, verified: false, remarks: "" },
                { id: "em3", name: "Last 3 Months Salary Slips", submitted: false, verified: false, remarks: "" },
                { id: "em4", name: "Last 3 Months Bank Statement", submitted: false, verified: false, remarks: "" },
            ]
        },
        {
            title: "4. Bank Details",
            items: [
                { id: "bk1", name: "Cancelled Cheque", submitted: false, verified: false, remarks: "" },
                { id: "bk2", name: "Bank Passbook Copy", submitted: false, verified: false, remarks: "" },
            ]
        },
        {
            title: "5. Family KYC",
            items: [
                { id: "kyc1", name: "Aadhaar of Parents/Spouse", submitted: false, verified: false, remarks: "" },
            ]
        },
        {
            title: "6. Company Property & Access",
            items: [
                { id: "pr1", name: "Laptop", submitted: false, verified: false, remarks: "" },
                { id: "pr2", name: "ID Card", submitted: false, verified: false, remarks: "" },
                { id: "pr3", name: "Email & System Access", submitted: false, verified: false, remarks: "" },
            ]
        },
        {
            title: "7. Mandatory HR Documents",
            items: [
                { id: "hr1", name: "Offer Letter Acceptance", submitted: false, verified: false, remarks: "" },
                { id: "hr2", name: "Appointment Letter", submitted: false, verified: false, remarks: "" },
                { id: "hr3", name: "NDA (Confidentiality Agreement)", submitted: false, verified: false, remarks: "" },
                { id: "hr4", name: "Company Policies Acceptance", submitted: false, verified: false, remarks: "" },
            ]
        }
    ];

    const [categories, setCategories] = useState<DocumentCategory[]>(INITIAL_CATEGORIES);

    useEffect(() => {
        fetchRecords();
    }, []);

    const fetchRecords = async () => {
        try {
            setLoading(true);
            const data = await documentChecklistApi.getAll();
            setRecords(data);
        } catch (error: any) {
            showErrorAlert('Error', error.message || 'Failed to fetch records');
        } finally {
            setLoading(false);
        }
    };

    const handleDocChange = (catIndex: number, docIndex: number, field: keyof DocumentItem, value: any) => {
        const newCategories = [...categories];
        newCategories[catIndex].items[docIndex] = {
            ...newCategories[catIndex].items[docIndex],
            [field]: value
        };
        setCategories(newCategories);
    };

    const handleReset = () => {
        setFormData({
            employeeName: '',
            designation: '',
            department: '',
            dateOfJoining: '',
            workLocation: 'Mohannagar, Ghaziabad',
            employeeCode: '',
            employeeSignatureDate: '',
            hrName: '',
            hrRemarks: '',
            hrSignatureDate: '',
        });
        setCategories(INITIAL_CATEGORIES);
        setIsEditing(false);
        setCurrentId(null);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const submitData = {
                ...formData,
                categories
            };

            if (isEditing && currentId) {
                await documentChecklistApi.update(currentId, submitData);
                showSuccessAlert('Checklist Updated', 'Document verification checklist has been updated successfully.');
            } else {
                await documentChecklistApi.create(submitData);
                showSuccessAlert('Checklist Saved', 'Document verification checklist has been saved successfully.');
            }
            setShowForm(false);
            handleReset();
            fetchRecords();
        } catch (error: any) {
            showErrorAlert('Error', error.message || 'Failed to save checklist');
        }
    };

    const handleEdit = (record: any) => {
        setFormData({
            employeeName: record.employeeName,
            designation: record.designation,
            department: record.department,
            dateOfJoining: record.dateOfJoining ? record.dateOfJoining.split('T')[0] : '',
            workLocation: record.workLocation,
            employeeCode: record.employeeCode,
            employeeSignatureDate: record.employeeSignatureDate ? record.employeeSignatureDate.split('T')[0] : '',
            hrName: record.hrName || '',
            hrRemarks: record.hrRemarks || '',
            hrSignatureDate: record.hrSignatureDate ? record.hrSignatureDate.split('T')[0] : '',
        });
        setCategories(record.categories || INITIAL_CATEGORIES);
        setIsEditing(true);
        setCurrentId(record._id);
        setShowForm(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id: string) => {
        const confirmed = await showDeleteConfirmation();
        if (confirmed) {
            try {
                await documentChecklistApi.delete(id);
                fetchRecords();
                showSuccessAlert('Deleted', 'Record deleted successfully');
            } catch (error: any) {
                showErrorAlert('Error', error.message || 'Failed to delete record');
            }
        }
    };

    const onView = (id: string) => {
        navigate(`/hiring/step-7/view/${id}`);
    };

    const handleStatusChange = async (id: string, newStatus: string) => {
        try {
            await documentChecklistApi.update(id, { status: newStatus });
            fetchRecords();
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to update status');
        }
    };

    const filteredRecords = records.filter(rec =>
        rec.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rec.employeeCode.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const deptOptions = DEPARTMENTS.map(dept => ({ value: dept, label: dept }));

    return (
        <div className="page-container bg-slate-50/50 min-h-full pb-10">
            <PageHeader
                title="DOCUMENT CHECKLIST"
                rightElement={
                    <div className="flex items-center gap-2">
                        {!showForm && (
                            <button
                                onClick={() => setShowForm(true)}
                                className="btn btn-sm bg-green-700 text-white hover:bg-green-800 rounded-[2px] font-bold h-8 px-4 flex items-center gap-2"
                            >
                                <Plus className="h-4 w-4" />
                                <span>NEW CHECKLIST</span>
                            </button>
                        )}
                        <PrintButton />
                    </div>
                }
            />

            {/* PRINT VERSION */}
            <div className="hidden print:block font-serif text-black p-8 bg-white max-w-[900px] mx-auto min-h-screen">
                <div className="text-center mb-6">
                    <h1 className="text-2xl font-bold border-b-2 border-slate-900 pb-2 mb-1 tracking-tight">DOCUMENT RECEIPT & VERIFICATION CHECKLIST</h1>
                    <p className="text-[11px] font-medium">(To be completed during employee onboarding)</p>
                </div>

                <div className="mb-6">
                    <h2 className="text-sm font-bold bg-slate-100 p-1 mb-3 uppercase border-l-4 border-slate-900 px-3 tracking-wide">EMPLOYEE DETAILS</h2>
                    <div className="grid grid-cols-2 gap-y-3 px-2 text-xs">
                        <div className="flex border-b border-slate-100 pb-1 mr-4">
                            <span className="w-32 font-bold uppercase text-[10px] text-slate-500">Employee Name:</span>
                            <span className="font-bold border-b border-slate-900 w-full">{formData.employeeName || '____________________'}</span>
                        </div>
                        <div className="flex border-b border-slate-100 pb-1">
                            <span className="w-32 font-bold uppercase text-[10px] text-slate-500">Date of Joining:</span>
                            <span className="font-bold border-b border-slate-900 w-full">{formData.dateOfJoining || '____________________'}</span>
                        </div>
                        <div className="flex border-b border-slate-100 pb-1 mr-4">
                            <span className="w-32 font-bold uppercase text-[10px] text-slate-500">Designation:</span>
                            <span className="font-bold border-b border-slate-900 w-full">{formData.designation || '____________________'}</span>
                        </div>
                        <div className="flex border-b border-slate-100 pb-1">
                            <span className="w-32 font-bold uppercase text-[10px] text-slate-500">Work Location:</span>
                            <span className="font-bold border-b border-slate-900 w-full">{formData.workLocation}</span>
                        </div>
                        <div className="flex border-b border-slate-100 pb-1 mr-4">
                            <span className="w-32 font-bold uppercase text-[10px] text-slate-500">Department:</span>
                            <span className="font-bold border-b border-slate-900 w-full">{formData.department || '____________________'}</span>
                        </div>
                        <div className="flex border-b border-slate-100 pb-1">
                            <span className="w-32 font-bold uppercase text-[10px] text-slate-500">Employee Code:</span>
                            <span className="font-bold border-b border-slate-900 w-full">{formData.employeeCode || '____________________'}</span>
                        </div>
                    </div>
                </div>

                <div className="mb-4">
                    <h2 className="text-sm font-bold bg-slate-100 p-1 mb-2 uppercase border-l-4 border-slate-900 px-3 tracking-wide">B. DOCUMENT SUBMISSION</h2>
                    <p className="text-[10px] mb-4 px-2 tracking-tight">I <span className="font-bold border-b border-slate-900 px-2">{formData.employeeName || '____________________'}</span> hereby submit the following documents for verification.</p>
                </div>

                <div className="space-y-4">
                    <table className="w-full text-[10px] border-collapse">
                        <thead>
                            <tr className="bg-slate-50 border-y border-slate-300">
                                <th className="p-1 px-4 text-left border-r border-slate-200 w-12">No.</th>
                                <th className="p-1 px-4 text-left border-r border-slate-200">Document / Description</th>
                                <th className="p-1 px-4 text-center border-r border-slate-200 w-20">Submitted</th>
                                <th className="p-1 px-4 text-center border-r border-slate-200 w-20">Verified</th>
                                <th className="p-1 px-4 text-left w-64">Remarks</th>
                            </tr>
                        </thead>
                        <tbody>
                            {categories.map((cat, catIdx) => (
                                <React.Fragment key={cat.title}>
                                    <tr className="bg-slate-100/50">
                                        <td colSpan={5} className="p-1 px-4 font-bold border-b border-slate-200 uppercase tracking-tighter text-slate-600 bg-slate-50 text-[11px] py-1.5 flex items-center gap-2">
                                            {cat.title}
                                        </td>
                                    </tr>
                                    {cat.items.map((item, idx) => (
                                        <tr key={item.id} className="border-b border-slate-200 last:border-slate-300">
                                            <td className="p-1 px-4 text-center border-r border-slate-100">{idx + 1}</td>
                                            <td className="p-1 px-4 border-r border-slate-100">{item.name}</td>
                                            <td className="p-1 px-4 text-center border-r border-slate-100">
                                                <div className="w-4 h-4 border border-slate-900 mx-auto bg-white flex items-center justify-center font-bold">
                                                    {item.submitted ? "✓" : ""}
                                                </div>
                                            </td>
                                            <td className="p-1 px-4 text-center border-r border-slate-100 font-bold">
                                                <div className="w-4 h-4 border border-slate-900 mx-auto bg-white flex items-center justify-center">
                                                    {item.verified ? "✓" : ""}
                                                </div>
                                            </td>
                                            <td className="p-1 px-4 italic text-slate-600">{item.remarks || "________________________________________"}</td>
                                        </tr>
                                    ))}
                                </React.Fragment>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="mt-12 page-break-avoid">
                    <h2 className="text-sm font-bold bg-slate-100 p-1 mb-4 uppercase border-l-4 border-slate-900 px-3 tracking-wide">C. EMPLOYEE DECLARATION</h2>
                    <p className="text-[11px] mb-8 leading-relaxed">I declare that the information and documents submitted by me are true, correct and complete to the best of my knowledge.</p>
                    <div className="grid grid-cols-2 gap-x-24 gap-y-12">
                        <div className="border-t border-slate-900 pt-1">
                            <span className="font-bold text-[10px] block uppercase text-slate-400 mb-1">Employee Name:</span>
                            <span className="font-bold">{formData.employeeName || '____________________'}</span>
                        </div>
                        <div className="border-t border-slate-900 pt-1">
                            <span className="font-bold text-[10px] block uppercase text-slate-400 mb-1">Employee Signature:</span>
                            <span className="font-bold text-slate-200">____________________</span>
                        </div>
                        <div className="border-t border-slate-900 pt-1">
                            <span className="font-bold text-[10px] block uppercase text-slate-400 mb-1">Date of Submission:</span>
                            <span className="font-bold">{formData.employeeSignatureDate || '____________________'}</span>
                        </div>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t-2 border-double border-slate-300 page-break-avoid">
                    <h2 className="text-sm font-bold bg-slate-100 p-1 mb-4 uppercase border-l-4 border-slate-400 px-3 tracking-wide">D. HR VERIFICATION SECTION</h2>
                    <div className="mb-6 border border-dashed border-slate-300 p-3 min-h-[40px]">
                        <span className="font-bold text-[10px] block uppercase text-slate-400 mb-1">HR Remarks:</span>
                        <p className="text-[11px] font-bold">{formData.hrRemarks}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-x-24 gap-y-12 mt-8">
                        <div className="border-t border-slate-500 pt-1">
                            <span className="font-bold text-[10px] block uppercase text-slate-400 mb-1">HR Name:</span>
                            <span className="font-bold">{formData.hrName || '____________________'}</span>
                        </div>
                        <div className="border-t border-slate-500 pt-1">
                            <span className="font-bold text-[10px] block uppercase text-slate-400 mb-1">HR Signature:</span>
                            <span className="font-bold text-slate-200">____________________</span>
                        </div>
                        <div className="border-t border-slate-500 pt-1">
                            <span className="font-bold text-[10px] block uppercase text-slate-400 mb-1">Signature Date:</span>
                            <span className="font-bold">{formData.hrSignatureDate || '____________________'}</span>
                        </div>
                    </div>
                </div>
            </div>

            {showForm ? (
                <div className="section-card shadow-sm border-slate-200 overflow-hidden no-print">
                    <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                        <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                            <ClipboardCheck className="h-4 w-4 text-[#0d3c68]" />
                            Staff Document Verification Checklist
                        </h2>
                        <button
                            onClick={() => setShowForm(false)}
                            className="text-[11px] font-bold text-red-500 hover:text-red-700 uppercase tracking-tight"
                        >
                            Cancel
                        </button>
                    </div>

                    <div className="p-4 space-y-6">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Basic Details Section */}
                            <div className="bg-slate-50/30 p-4 border border-slate-100 rounded">
                                <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                                    <FileText className="h-3 w-3" /> Basic Information
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <FormField label="Employee Name:" required>
                                        <FormInput value={formData.employeeName} onChange={(e) => setFormData(p => ({ ...p, employeeName: e.target.value }))} required />
                                    </FormField>
                                    <FormField label="Designation:" required>
                                        <FormInput value={formData.designation} onChange={(e) => setFormData(p => ({ ...p, designation: e.target.value }))} required />
                                    </FormField>
                                    <FormField label="Department:" required>
                                        <FormSelect options={deptOptions} value={formData.department} onChange={(e) => setFormData(p => ({ ...p, department: e.target.value }))} required />
                                    </FormField>
                                    <FormField label="Date of Joining:" required>
                                        <FormInput type="date" value={formData.dateOfJoining} onChange={(e) => setFormData(p => ({ ...p, dateOfJoining: e.target.value }))} required />
                                    </FormField>
                                    <FormField label="Work Location:" required>
                                        <FormInput value={formData.workLocation} onChange={(e) => setFormData(p => ({ ...p, workLocation: e.target.value }))} required />
                                    </FormField>
                                    <FormField label="Employee Code:" required>
                                        <FormInput value={formData.employeeCode} onChange={(e) => setFormData(p => ({ ...p, employeeCode: e.target.value }))} required />
                                    </FormField>
                                </div>
                            </div>

                            {/* CHECKLIST TABLE */}
                            <div className="overflow-x-auto border border-slate-200 rounded-sm shadow-sm">
                                <table className="w-full border-collapse">
                                    <thead>
                                        <tr className="bg-slate-50/80">
                                            <th className="border border-slate-200 px-3 py-2 text-left text-[11px] font-bold text-[#0d3c68] uppercase w-12 text-center">Sr.</th>
                                            <th className="border border-slate-200 px-3 py-2 text-left text-[11px] font-bold text-[#0d3c68] uppercase">Document / Item Description</th>
                                            <th className="border border-slate-200 px-3 py-2 text-center text-[11px] font-bold text-[#0d3c68] uppercase w-24">Submitted</th>
                                            <th className="border border-slate-200 px-3 py-2 text-center text-[11px] font-bold text-[#0d3c68] uppercase w-28 tracking-tighter">Verified (HR)</th>
                                            <th className="border border-slate-200 px-3 py-2 text-left text-[11px] font-bold text-[#0d3c68] uppercase w-1/3">Internal Remarks / Observations</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {categories.map((cat, catIdx) => (
                                            <React.Fragment key={cat.title}>
                                                <tr className="bg-slate-100/50">
                                                    <td colSpan={5} className="border border-slate-200 px-3 py-1.5 font-bold text-[#0d3c68] uppercase text-[10px] tracking-wider">
                                                        {cat.title}
                                                    </td>
                                                </tr>
                                                {cat.items.map((item, docIdx) => (
                                                    <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                                                        <td className="border border-slate-200 px-3 py-2 text-[12px] font-medium text-slate-600 text-center bg-slate-50/30">{docIdx + 1}</td>
                                                        <td className="border border-slate-200 px-3 py-2 text-[12px] font-bold text-slate-900">{item.name}</td>
                                                        <td className="border border-slate-200 px-3 py-2 text-center text-center">
                                                            <button
                                                                type="button"
                                                                onClick={() => handleDocChange(catIdx, docIdx, 'submitted', !item.submitted)}
                                                                className={cn(
                                                                    "mx-auto flex items-center justify-center h-5 w-5 transition-all border-2",
                                                                    item.submitted
                                                                        ? "bg-green-600 text-white border-green-600 shadow-inner"
                                                                        : "bg-white border-slate-400 text-slate-300 hover:border-[#0d3c68]/50"
                                                                )}
                                                            >
                                                                {item.submitted ? <Check className="h-4 w-4" /> : null}
                                                            </button>
                                                        </td>
                                                        <td className="border border-slate-200 px-3 py-2 text-center">
                                                            <button
                                                                type="button"
                                                                onClick={() => handleDocChange(catIdx, docIdx, 'verified', !item.verified)}
                                                                className={cn(
                                                                    "mx-auto flex items-center justify-center h-5 w-5 transition-all border-2",
                                                                    item.verified
                                                                        ? "bg-[#0d3c68] text-white border-[#0d3c68] shadow-inner"
                                                                        : "bg-white border-slate-400 text-slate-300 hover:border-[#0d3c68]/50"
                                                                )}
                                                            >
                                                                {item.verified ? <Check className="h-4 w-4" /> : null}
                                                            </button>
                                                        </td>
                                                        <td className="border border-slate-200 px-2 py-1 bg-white/50">
                                                            <input
                                                                type="text"
                                                                value={item.remarks}
                                                                onChange={(e) => handleDocChange(catIdx, docIdx, 'remarks', e.target.value)}
                                                                placeholder="Enter remarks here..."
                                                                className="w-full h-8 px-2 border-2 border-slate-400 bg-white rounded-[2px] text-[10px] placeholder:text-[10px] text-slate-700 outline-none focus:border-[#0d3c68] placeholder:text-slate-400 font-medium transition-all"
                                                            />
                                                        </td>
                                                    </tr>
                                                ))}
                                            </React.Fragment>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* NEW SECTIONS: Declaration & Verification */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                                <div className="bg-white p-4 border border-slate-300 rounded shadow-sm">
                                    <h3 className="text-[11px] font-bold text-[#0d3c68] uppercase tracking-widest mb-4 flex items-center gap-2">
                                        <PencilLine className="h-3.5 w-3.5" /> Employee Declaration
                                    </h3>
                                    <div className="space-y-4">
                                        <p className="text-[11px] text-slate-500 italic pb-2 border-b border-slate-100">"I declare that the information and documents submitted by me are true, correct and complete."</p>
                                        <FormField label="Submission Date:">
                                            <FormInput type="date" value={formData.employeeSignatureDate} onChange={(e) => setFormData(p => ({ ...p, employeeSignatureDate: e.target.value }))} />
                                        </FormField>
                                    </div>
                                </div>

                                <div className="bg-white p-4 border border-slate-300 rounded shadow-sm">
                                    <h3 className="text-[11px] font-bold text-[#0d3c68] uppercase tracking-widest mb-4 flex items-center gap-2">
                                        <ShieldCheck className="h-3.5 w-3.5" /> HR Verification Details
                                    </h3>
                                    <div className="space-y-4">
                                        <div className="grid grid-cols-2 gap-4">
                                            <FormField label="HR Verified By (Name):">
                                                <FormInput value={formData.hrName} onChange={(e) => setFormData(p => ({ ...p, hrName: e.target.value }))} placeholder="Enter HR Name" />
                                            </FormField>
                                            <FormField label="Verification Date:">
                                                <FormInput type="date" value={formData.hrSignatureDate} onChange={(e) => setFormData(p => ({ ...p, hrSignatureDate: e.target.value }))} />
                                            </FormField>
                                        </div>
                                        <FormField label="General HR Remarks:">
                                            <FormInput value={formData.hrRemarks} onChange={(e) => setFormData(p => ({ ...p, hrRemarks: e.target.value }))} placeholder="Overall verification status remarks..." />
                                        </FormField>
                                    </div>
                                </div>
                            </div>

                            {/* FORM FOOTER */}
                            <div className="flex flex-col sm:flex-row justify-end items-center gap-2 pt-6 border-t border-slate-100">
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="group flex items-center gap-2 px-6 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 transition-all rounded-[2px]"
                                >
                                    <RotateCcw className="h-3.5 w-3.5 transition-transform group-hover:-rotate-45" />
                                    RESET ALL
                                </button>
                                <button
                                    type="submit"
                                    className="flex items-center gap-2 px-10 py-2 text-xs font-bold bg-[#0d3c68] text-white hover:bg-[#0a2e50] shadow-md hover:shadow-lg transition-all rounded-[2px] tracking-wide"
                                >
                                    <Save className="h-4 w-4" />
                                    SAVE CHECKLIST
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
                            <ClipboardCheck className="h-4 w-4 text-[#0d3c68]" />
                            Employee Onboarding Records
                        </h2>
                    </div>

                    <div className="p-0 border-t-0">
                        <div className="toolbar px-5 py-3 bg-slate-50/30 flex items-center justify-between border-b border-slate-100">
                            <div className="search-input flex-1 max-w-sm">
                                <Search className="h-4 w-4 text-slate-400" />
                                <input
                                    type="text"
                                    className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-slate-400"
                                    placeholder="Search staff checklist by name or code..."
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
                                {
                                    key: 'employeeName',
                                    label: 'Employee Name',
                                    width: '200px',
                                    render: (val: any) => (
                                        <span className="truncate block whitespace-nowrap font-medium text-slate-600 text-[11px]">{val}</span>
                                    )
                                },
                                {
                                    key: 'designation',
                                    label: 'Position',
                                    width: '180px',
                                    render: (val: any) => (
                                        <span className="truncate block whitespace-nowrap font-medium text-slate-600 text-[11px]">{val}</span>
                                    )
                                },
                                {
                                    key: 'employeeCode',
                                    label: 'Employee Code',
                                    width: '120px',
                                    render: (val: any) => (
                                        <span className="truncate block whitespace-nowrap font-medium text-slate-600 text-[11px]">{val}</span>
                                    )
                                },
                                {
                                    key: 'department',
                                    label: 'Department',
                                    width: '150px',
                                    render: (val: any) => (
                                        <span className="truncate block whitespace-nowrap font-medium text-slate-600 text-[11px]">{val}</span>
                                    )
                                },
                                {
                                    key: 'dateOfJoining',
                                    label: 'Date of Joining',
                                    width: '120px',
                                    render: (val: any) => (
                                        <span className="whitespace-nowrap font-medium text-slate-600 text-[11px]">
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
                                                value={val}
                                                onChange={(e) => handleStatusChange(row._id, e.target.value)}
                                                className={cn(
                                                    "appearance-none cursor-pointer pl-2 pr-7 py-1 rounded-[2px] text-[10px] font-bold uppercase tracking-wider transition-all border outline-none",
                                                    val === 'active'
                                                        ? "bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
                                                        : "bg-red-50 text-red-700 border-red-200 hover:bg-red-100"
                                                )}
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
                                        <span className="text-red-600 font-bold text-[10px] uppercase truncate block">
                                            {val || 'Admin'}
                                        </span>
                                    )
                                },
                                {
                                    key: 'updatedAt',
                                    label: 'Last Update',
                                    width: '160px',
                                    render: (val: any) => (
                                        <span className="text-slate-500 font-medium text-[10px] whitespace-nowrap">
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
                            onDelete={(row: any) => handleDelete(row._id)}
                            onView={(row: any) => navigate(`/hiring/step-7/view/${row._id}`)}
                            loading={loading}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}