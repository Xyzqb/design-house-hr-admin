import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ClipboardList, Save, RotateCcw, Plus, Search, FileText, ChevronDown, Check, UserCheck, ShieldCheck, MailCheck, FileCheck2, Trash2, Eye, Edit2 } from 'lucide-react';
import { FormField, FormInput, FormSelect, FormRadioGroup, FormTextarea } from '@/components/common/FormComponents';
import { PageHeader } from '@/components/common/PageHeader';
import { PrintButton } from '@/components/common/PrintButton';
import { PrintHeader } from '@/components/common/PrintHeader';
import { DataTable } from '@/components/common/DataTable';
import { DEPARTMENTS } from '@/utils/constants';
import { showSuccessAlert, showErrorAlert, showDeleteConfirmation } from '@/utils/alerts';
import { cn } from '@/lib/utils';
import { bgvApi } from '@/lib/api';

const INITIAL_FORM_DATA = {
    type: 'request' as 'request' | 'report',
    // Common fields
    candidateName: '',
    department: '',
    position: '',
    mobileNo: '',
    emailId: '',
    status: 'active',

    // --- REQUEST FORM DATA ---
    fullName: '',
    joiningDate: '',
    positionFor: '',
    homeNo: '',
    alternateNo: '',
    currentAddress: '',
    currentState: 'Uttar Pradesh',
    currentCityPin: '',
    currentCountry: 'Bharat',
    permanentAddress: '',
    permanentState: 'Uttar Pradesh',
    permanentCityPin: '',
    permanentCountry: 'Bharat',

    docs: {
        aadhaarCard: false, panCard: false, marksheet10: false, marksheet12: false,
        graduationCert: false, pgCert: false, expCerts: false, relievingLetter: false,
        prevApptLetters: false, salarySlips3Months: false, bankStatements3Months: false, policeVerif: false,
    },

    ref1: { name: '', designation: '', relationship: '', organization: '', mobileNo: '', emailId: '', durationKnown: '' },
    ref2: { name: '', designation: '', relationship: '', organization: '', mobileNo: '', emailId: '', durationKnown: '' },

    bgvType: {
        idVerification: false, addressVerification: false, employmentVerification: false,
        policeVerification: false, educationVerification: false, referenceCheck: false, completePackage: false,
    },

    requestedBy: '',
    requestDate: '',
    requestDesignation: 'HR Manager',
    priorityLevel: 'Normal',

    requestApprovals: {
        hrManager: { name: '', signature: '', date: '' },
        deptHead: { name: '', signature: '', date: '' },
        director: { name: '', signature: '', date: '' },
    },

    // --- REPORT FORM DATA ---
    reportCandidateName: '',
    reportPosition: '',
    reportEmpCode: '',
    reportDepartment: '',
    reportDOJ: '',
    reportMobileNo: '',
    reportEmailId: '',

    verifResults: {
        id: { verified: false, discrepancy: false, remarks: '' },
        address: { verified: false, discrepancy: false, remarks: '' },
        education: {
            tenth: { verified: false, remarks: '' },
            twelfth: { verified: false, remarks: '' },
            graduation: { verified: false, remarks: '' },
            postGrad: { verified: false, remarks: '' },
        },
        employment: {
            employer1: { verified: false, remarks: '' },
            employer2: { verified: false, remarks: '' },
        },
        reference: {
            ref1: { outcome: '', comments: '' },
            ref2: { outcome: '', comments: '' },
        },
        criminal: { clear: false, recordFound: false, details: '' },
    },

    verifSummary: {
        overallResult: '',
        hrRemark: '',
    },

    reportApprovals: {
        hrManager: { name: '', signature: '', date: '' },
        director: { name: '', signature: '', date: '' },
    }
};

export function Step8BGVRequest() {
    const navigate = useNavigate();
    const [showForm, setShowForm] = useState(false);
    const [activeTab, setActiveTab] = useState<'request' | 'report'>('request');
    const [isEditing, setIsEditing] = useState(false);
    const [currentId, setCurrentId] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [records, setRecords] = useState<any[]>([]);
    const [searchQuery, setSearchQuery] = useState('');

    const [formData, setFormData] = useState(INITIAL_FORM_DATA);

    useEffect(() => {
        fetchRecords();
    }, []);

    const fetchRecords = async () => {
        try {
            setLoading(true);
            const data = await bgvApi.getAll();
            setRecords(data);
        } catch (error: any) {
            showErrorAlert('Error', error.message || 'Failed to fetch BGV records');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (field: string, value: any) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleNestedChange = (parent: string, child: string, value: any) => {
        setFormData((prev) => ({
            ...prev,
            [parent]: { ...(prev as any)[parent], [child]: value }
        }));
    };

    const handleDocChange = (docField: string, value: boolean) => {
        setFormData((prev) => ({
            ...prev,
            docs: { ...prev.docs, [docField]: value }
        }));
    };

    const handleBgvTypeChange = (typeField: string, value: boolean) => {
        setFormData((prev) => ({
            ...prev,
            bgvType: { ...prev.bgvType, [typeField]: value }
        }));
    };

    const handleRefChange = (refKey: 'ref1' | 'ref2', field: string, value: string) => {
        setFormData((prev) => ({
            ...prev,
            [refKey]: { ...prev[refKey], [field]: value }
        }));
    };

    const handleApprovalChange = (type: 'requestApprovals' | 'reportApprovals', role: string, field: string, value: string) => {
        setFormData((prev) => ({
            ...prev,
            [type]: {
                ...(prev as any)[type],
                [role]: { ...(prev as any)[type][role], [field]: value }
            }
        }));
    };

    const handleVerifResultChange = (category: string, field: string, value: any) => {
        setFormData((prev) => ({
            ...prev,
            verifResults: {
                ...prev.verifResults,
                [category]: { ...(prev.verifResults as any)[category], [field]: value }
            }
        }));
    };

    const handleNestedVerifChange = (category: string, subCategory: string, field: string, value: any) => {
        setFormData((prev) => ({
            ...prev,
            verifResults: {
                ...prev.verifResults,
                [category]: {
                    ...(prev.verifResults as any)[category],
                    [subCategory]: { ...(prev.verifResults as any)[category][subCategory], [field]: value }
                }
            }
        }));
    };

    const handleReset = () => {
        setFormData(INITIAL_FORM_DATA);
        setIsEditing(false);
        setCurrentId(null);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const submitData = {
                ...formData,
                type: activeTab,
                candidateName: activeTab === 'request' ? formData.fullName : formData.reportCandidateName,
                department: activeTab === 'request' ? formData.department : formData.reportDepartment,
                position: activeTab === 'request' ? formData.positionFor : formData.reportPosition,
                mobileNo: activeTab === 'request' ? formData.mobileNo : (formData as any).reportMobileNo || formData.mobileNo,
                emailId: activeTab === 'request' ? formData.emailId : (formData as any).reportEmailId || formData.emailId
            };

            if (isEditing && currentId) {
                await bgvApi.update(currentId, submitData);
                showSuccessAlert('Updated', 'BGV record has been updated successfully.');
            } else {
                await bgvApi.create(submitData);
                showSuccessAlert('Saved', 'BGV record has been saved successfully.');
            }
            setShowForm(false);
            handleReset();
            fetchRecords();
        } catch (error: any) {
            showErrorAlert('Error', error.message || 'Failed to save BGV record');
        }
    };

    const handleEdit = (record: any) => {
        // Handle potential legacy nested data or missing fields
        const unpackedData = {
            ...record,
            ...(record.requestData || {}),
            ...(record.reportData || {})
        };

        const formattedRecord = {
            ...INITIAL_FORM_DATA, // Start with a complete initial state
            ...unpackedData, // Overlay with record data
            joiningDate: unpackedData.joiningDate ? unpackedData.joiningDate.split('T')[0] : '',
            requestDate: unpackedData.requestDate ? unpackedData.requestDate.split('T')[0] : '',
            reportDOJ: unpackedData.reportDOJ ? unpackedData.reportDOJ.split('T')[0] : '',
        };

        // Deep merge nested objects to ensure completeness
        if (unpackedData.docs) formattedRecord.docs = { ...INITIAL_FORM_DATA.docs, ...unpackedData.docs };
        if (unpackedData.ref1) formattedRecord.ref1 = { ...INITIAL_FORM_DATA.ref1, ...unpackedData.ref1 };
        if (unpackedData.ref2) formattedRecord.ref2 = { ...INITIAL_FORM_DATA.ref2, ...unpackedData.ref2 };
        if (unpackedData.bgvType) formattedRecord.bgvType = { ...INITIAL_FORM_DATA.bgvType, ...unpackedData.bgvType };
        if (unpackedData.requestApprovals) formattedRecord.requestApprovals = { ...INITIAL_FORM_DATA.requestApprovals, ...unpackedData.requestApprovals };

        if (unpackedData.verifResults) {
            formattedRecord.verifResults = { ...INITIAL_FORM_DATA.verifResults, ...unpackedData.verifResults };
            // Deep merge sub-objects within verifResults
            if (unpackedData.verifResults.id) formattedRecord.verifResults.id = { ...INITIAL_FORM_DATA.verifResults.id, ...unpackedData.verifResults.id };
            if (unpackedData.verifResults.address) formattedRecord.verifResults.address = { ...INITIAL_FORM_DATA.verifResults.address, ...unpackedData.verifResults.address };
            if (unpackedData.verifResults.education) formattedRecord.verifResults.education = { ...INITIAL_FORM_DATA.verifResults.education, ...unpackedData.verifResults.education };
            if (unpackedData.verifResults.employment) formattedRecord.verifResults.employment = { ...INITIAL_FORM_DATA.verifResults.employment, ...unpackedData.verifResults.employment };
            if (unpackedData.verifResults.reference) formattedRecord.verifResults.reference = { ...INITIAL_FORM_DATA.verifResults.reference, ...unpackedData.verifResults.reference };
            if (unpackedData.verifResults.criminal) formattedRecord.verifResults.criminal = { ...INITIAL_FORM_DATA.verifResults.criminal, ...unpackedData.verifResults.criminal };
        }

        if (unpackedData.verifSummary) formattedRecord.verifSummary = { ...INITIAL_FORM_DATA.verifSummary, ...unpackedData.verifSummary };
        if (unpackedData.reportApprovals) formattedRecord.reportApprovals = { ...INITIAL_FORM_DATA.reportApprovals, ...unpackedData.reportApprovals };

        // Fix dates in approvals
        if (formattedRecord.requestApprovals) {
            Object.keys(formattedRecord.requestApprovals).forEach(role => {
                if ((formattedRecord.requestApprovals as any)[role] && (formattedRecord.requestApprovals as any)[role].date) {
                    (formattedRecord.requestApprovals as any)[role].date = (formattedRecord.requestApprovals as any)[role].date.split('T')[0];
                }
            });
        }
        if (formattedRecord.reportApprovals) {
            Object.keys(formattedRecord.reportApprovals).forEach(role => {
                if ((formattedRecord.reportApprovals as any)[role] && (formattedRecord.reportApprovals as any)[role].date) {
                    (formattedRecord.reportApprovals as any)[role].date = (formattedRecord.reportApprovals as any)[role].date.split('T')[0];
                }
            });
        }

        setFormData(formattedRecord);
        setIsEditing(true);
        setCurrentId(record._id);
        setActiveTab(record.type);
        setShowForm(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id: string) => {
        const confirmed = await showDeleteConfirmation();
        if (confirmed) {
            try {
                await bgvApi.delete(id);
                fetchRecords();
                showSuccessAlert('Deleted', 'BGV record deleted successfully');
            } catch (error: any) {
                showErrorAlert('Error', error.message || 'Failed to delete record');
            }
        }
    };

    const handleStatusChange = async (id: string, newStatus: string) => {
        try {
            await bgvApi.update(id, { status: newStatus });
            fetchRecords();
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to update status');
        }
    };

    const filteredRecords = records.filter(rec =>
        rec.type === activeTab && (
            rec.candidateName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            rec.department?.toLowerCase().includes(searchQuery.toLowerCase())
        )
    );

    const deptOptions = DEPARTMENTS.map(dept => ({ value: dept, label: dept }));

    return (
        <div className="page-container bg-slate-50/50 min-h-full pb-10">
            <PageHeader
                title="BGV MANAGEMENT"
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
                                <span>NEW BGV TICKET</span>
                            </button>
                        )}
                        <PrintButton />
                    </div>
                }
            />

            <PrintHeader title="Step 8 - BGV Request Form & Report" subtitle="Background Verification Control" />

            <div className="section-card shadow-sm border-slate-200 overflow-hidden mb-6">
                {/* TAB NAVIGATION - ALWAYS VISIBLE TO TOGGLE BETWEEN REQUESTS AND REPORTS */}
                <div className="bg-slate-50 px-2 pt-2 border-b border-slate-200 flex items-center gap-1">
                    <button
                        onClick={() => setActiveTab('request')}
                        className={cn(
                            "px-6 py-2.5 text-[11px] font-bold uppercase tracking-wider rounded-t-[4px] transition-all flex items-center gap-2 border-b-2",
                            activeTab === 'request'
                                ? "bg-white text-[#0d3c68] border-[#0d3c68] shadow-[0_-2px_10px_rgba(0,0,0,0.05)]"
                                : "text-slate-700 border-transparent hover:text-[#0d3c68]"
                        )}
                    >
                        <ClipboardList className="h-4 w-4" />
                        1. BGV REQUEST FORM
                    </button>
                    <button
                        onClick={() => setActiveTab('report')}
                        className={cn(
                            "px-6 py-2.5 text-[11px] font-bold uppercase tracking-wider rounded-t-[4px] transition-all flex items-center gap-2 border-b-2",
                            activeTab === 'report'
                                ? "bg-white text-[#0d3c68] border-[#0d3c68] shadow-[0_-2px_10px_rgba(0,0,0,0.05)]"
                                : "text-slate-700 border-transparent hover:text-[#0d3c68]"
                        )}
                    >
                        <FileCheck2 className="h-4 w-4" />
                        2. BGV FINAL REPORT
                    </button>
                    <div className="flex-1" />
                    {showForm && (
                        <button
                            onClick={() => setShowForm(false)}
                            className="px-4 py-1.5 text-[10px] font-bold text-red-500 hover:bg-red-50 rounded uppercase transition-colors"
                        >
                            Cancel
                        </button>
                    )}
                </div>

                {showForm ? (
                    <div className="p-4">
                        <form onSubmit={handleSubmit} className="space-y-8">
                            {activeTab === 'request' ? (
                                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                    {/* SECTION A: CANDIDATE DETAILS */}
                                    <div className="space-y-4">
                                        <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                            <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">A</span>
                                            Candidate Details
                                        </h3>

                                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                            <FormField label="Full Name:" required>
                                                <FormInput value={formData.fullName} onChange={(e) => handleChange('fullName', e.target.value)} required />
                                            </FormField>
                                            <FormField label="Joining Date:" required>
                                                <FormInput type="date" value={formData.joiningDate} onChange={(e) => handleChange('joiningDate', e.target.value)} required />
                                            </FormField>
                                            <FormField label="Position For:" required>
                                                <FormInput value={formData.positionFor} onChange={(e) => handleChange('positionFor', e.target.value)} required />
                                            </FormField>
                                            <FormField label="Home No.:">
                                                <FormInput value={formData.homeNo} onChange={(e) => handleChange('homeNo', e.target.value)} />
                                            </FormField>
                                            <FormField label="Department:" required>
                                                <FormSelect options={deptOptions} value={formData.department} onChange={(e) => handleChange('department', e.target.value)} required />
                                            </FormField>
                                            <FormField label="Alternate No.:">
                                                <FormInput value={formData.alternateNo} onChange={(e) => handleChange('alternateNo', e.target.value)} />
                                            </FormField>
                                            <FormField label="Email ID:" required>
                                                <FormInput type="email" value={formData.emailId} onChange={(e) => handleChange('emailId', e.target.value)} required />
                                            </FormField>
                                            <FormField label="Mobile No.:" required>
                                                <FormInput value={formData.mobileNo} onChange={(e) => handleChange('mobileNo', e.target.value)} required />
                                            </FormField>
                                        </div>

                                        <div className="space-y-4 mt-4">
                                            {/* Addresses */}
                                            <div className="space-y-4 p-5 bg-white border-2 border-slate-200 rounded shadow-sm hover:border-[#0d3c68]/30 transition-colors">
                                                <h4 className="text-[11px] font-bold text-[#0d3c68] uppercase tracking-widest">Current Address Details</h4>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                                                    <FormField label="Current Address:">
                                                        <FormInput value={formData.currentAddress} onChange={(e) => handleChange('currentAddress', e.target.value)} />
                                                    </FormField>
                                                    <FormField label="State:">
                                                        <FormInput value={formData.currentState} onChange={(e) => handleChange('currentState', e.target.value)} />
                                                    </FormField>
                                                    <FormField label="City & Pin Code:">
                                                        <FormInput value={formData.currentCityPin} onChange={(e) => handleChange('currentCityPin', e.target.value)} />
                                                    </FormField>
                                                    <FormField label="Country:">
                                                        <FormInput value={formData.currentCountry} onChange={(e) => handleChange('currentCountry', e.target.value)} />
                                                    </FormField>
                                                </div>
                                            </div>
                                            <div className="space-y-4 p-5 bg-white border-2 border-slate-200 rounded shadow-sm hover:border-[#0d3c68]/30 transition-colors">
                                                <h4 className="text-[11px] font-bold text-[#0d3c68] uppercase tracking-widest">Permanent Address Details</h4>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                                                    <FormField label="Permanent Address:">
                                                        <FormInput value={formData.permanentAddress} onChange={(e) => handleChange('permanentAddress', e.target.value)} />
                                                    </FormField>
                                                    <FormField label="State:">
                                                        <FormInput value={formData.permanentState} onChange={(e) => handleChange('permanentState', e.target.value)} />
                                                    </FormField>
                                                    <FormField label="City & Pin Code:">
                                                        <FormInput value={formData.permanentCityPin} onChange={(e) => handleChange('permanentCityPin', e.target.value)} />
                                                    </FormField>
                                                    <FormField label="Country:">
                                                        <FormInput value={formData.permanentCountry} onChange={(e) => handleChange('permanentCountry', e.target.value)} />
                                                    </FormField>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* SECTION B: DOCUMENTS */}
                                    <div className="space-y-4 pt-2">
                                        <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                            <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">B</span>
                                            Documents Submitted for Verification
                                        </h3>
                                        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-3 bg-slate-50/50 p-5 rounded border-2 border-slate-100">
                                            {[
                                                { id: 'aadhaarCard', label: 'Aadhaar Card' }, { id: 'panCard', label: 'PAN Card' },
                                                { id: 'marksheet10', label: '10th Marksheet' }, { id: 'marksheet12', label: '12th Marksheet' },
                                                { id: 'graduationCert', label: 'Graduation Certificate' }, { id: 'pgCert', label: 'Post Graduate Certificate' },
                                                { id: 'expCerts', label: 'Experience Certificates' }, { id: 'relievingLetter', label: 'Relieving Letter' },
                                                { id: 'prevApptLetters', label: 'Prev Appointment Letters' }, { id: 'salarySlips3Months', label: 'Last 3 Months Salary Slips' },
                                                { id: 'bankStatements3Months', label: 'Last 3 Months Bank Statements' }, { id: 'policeVerif', label: 'Police Verification' },
                                            ].map((doc) => (
                                                <label key={doc.id} className="flex items-center gap-3 cursor-pointer group">
                                                    <div onClick={() => handleDocChange(doc.id, !(formData.docs as any)[doc.id])}
                                                        className={cn("w-5 h-5 border-2 flex items-center justify-center rounded-[2px]", (formData.docs as any)[doc.id] ? "bg-[#0d3c68] border-[#0d3c68] text-white" : "bg-white border-slate-400")}
                                                    >
                                                        {(formData.docs as any)[doc.id] && <Check className="h-3.5 w-3.5" />}
                                                    </div>
                                                    <span className="text-[11px] font-semibold text-slate-700">{doc.label}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    {/* SECTION C: REFERENCE CHECK DETAILS */}
                                    <div className="space-y-4 pt-4">
                                        <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                            <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">C</span>
                                            Reference Check Details
                                        </h3>
                                        <div className="space-y-6">
                                            <div className="p-5 bg-white border-2 border-slate-200 rounded shadow-sm">
                                                <h4 className="text-[11px] font-extrabold text-[#0d3c68] mb-4 uppercase tracking-widest flex items-center gap-2">
                                                    1. Reference 1 – Professional Reference
                                                </h4>
                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-4">
                                                    <FormField label="Name:"><FormInput value={formData.ref1.name} onChange={(e) => handleRefChange('ref1', 'name', e.target.value)} /></FormField>
                                                    <FormField label="Designation:"><FormInput value={formData.ref1.designation} onChange={(e) => handleRefChange('ref1', 'designation', e.target.value)} /></FormField>
                                                    <FormField label="Duration Known:"><FormInput value={formData.ref1.durationKnown} onChange={(e) => handleRefChange('ref1', 'durationKnown', e.target.value)} /></FormField>
                                                    <FormField label="Relationship:"><FormInput value={formData.ref1.relationship} onChange={(e) => handleRefChange('ref1', 'relationship', e.target.value)} /></FormField>
                                                    <FormField label="Organization:"><FormInput value={formData.ref1.organization} onChange={(e) => handleRefChange('ref1', 'organization', e.target.value)} /></FormField>
                                                    <FormField label="Mobile Number:"><FormInput value={formData.ref1.mobileNo} onChange={(e) => handleRefChange('ref1', 'mobileNo', e.target.value)} /></FormField>
                                                    <FormField label="Email ID:"><FormInput value={formData.ref1.emailId} onChange={(e) => handleRefChange('ref1', 'emailId', e.target.value)} /></FormField>
                                                </div>
                                            </div>

                                            <div className="p-5 bg-white border-2 border-slate-200 rounded shadow-sm">
                                                <h4 className="text-[11px] font-extrabold text-[#0d3c68] mb-4 uppercase tracking-widest flex items-center gap-2">
                                                    2. Reference 2 – Professional
                                                </h4>
                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-4">
                                                    <FormField label="Name:"><FormInput value={formData.ref2.name} onChange={(e) => handleRefChange('ref2', 'name', e.target.value)} /></FormField>
                                                    <FormField label="Designation:"><FormInput value={formData.ref2.designation} onChange={(e) => handleRefChange('ref2', 'designation', e.target.value)} /></FormField>
                                                    <FormField label="Duration Known:"><FormInput value={formData.ref2.durationKnown} onChange={(e) => handleRefChange('ref2', 'durationKnown', e.target.value)} /></FormField>
                                                    <FormField label="Relationship:"><FormInput value={formData.ref2.relationship} onChange={(e) => handleRefChange('ref2', 'relationship', e.target.value)} /></FormField>
                                                    <FormField label="Organization:"><FormInput value={formData.ref2.organization} onChange={(e) => handleRefChange('ref2', 'organization', e.target.value)} /></FormField>
                                                    <FormField label="Mobile Number:"><FormInput value={formData.ref2.mobileNo} onChange={(e) => handleRefChange('ref2', 'mobileNo', e.target.value)} /></FormField>
                                                    <FormField label="Email ID:"><FormInput value={formData.ref2.emailId} onChange={(e) => handleRefChange('ref2', 'emailId', e.target.value)} /></FormField>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* SECTION D: TYPE OF BGV REQUIRED */}
                                    <div className="space-y-4 pt-4">
                                        <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                            <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">D</span>
                                            Type of BGV Required
                                        </h3>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-50/50 p-5 rounded border-2 border-slate-100">
                                            {[
                                                { id: 'idVerification', label: 'ID Verification' },
                                                { id: 'addressVerification', label: 'Address Verification' },
                                                { id: 'completePackage', label: 'Complete BGV Package' },
                                                { id: 'employmentVerification', label: 'Employment Verification' },
                                                { id: 'policeVerification', label: 'Police Verification' },
                                                { id: 'educationVerification', label: 'Education Verification' },
                                                { id: 'referenceCheck', label: 'Reference Check' },
                                            ].map((type) => (
                                                <label key={type.id} className="flex items-center gap-3 cursor-pointer">
                                                    <div onClick={() => handleBgvTypeChange(type.id, !(formData.bgvType as any)[type.id])}
                                                        className={cn("w-5 h-5 border-2 flex items-center justify-center rounded-[2px]", (formData.bgvType as any)[type.id] ? "bg-[#0d3c68] border-[#0d3c68] text-white" : "bg-white border-slate-400")}
                                                    >
                                                        {(formData.bgvType as any)[type.id] && <Check className="h-3.5 w-3.5" />}
                                                    </div>
                                                    <span className="text-[11px] font-bold text-slate-700">{type.label}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    {/* SECTION E: HR CONFIRMATION */}
                                    <div className="space-y-4 pt-4">
                                        <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                            <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">E</span>
                                            HR Confirmation
                                        </h3>
                                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                            <FormField label="Requested By:"><FormInput value={formData.requestedBy} onChange={(e) => handleChange('requestedBy', e.target.value)} /></FormField>
                                            <FormField label="Request Date:"><FormInput type="date" value={formData.requestDate} onChange={(e) => handleChange('requestDate', e.target.value)} /></FormField>
                                            <FormField label="Designation:"><FormInput value={formData.requestDesignation} onChange={(e) => handleChange('requestDesignation', e.target.value)} /></FormField>
                                            <FormField label="Priority Level:">
                                                <FormRadioGroup
                                                    name="priorityLevel"
                                                    options={[{ value: 'Normal', label: 'Normal' }, { value: 'Urgent', label: 'Urgent' }]}
                                                    value={formData.priorityLevel}
                                                    onChange={(val) => handleChange('priorityLevel', val)}
                                                />
                                            </FormField>
                                        </div>
                                    </div>

                                    {/* SECTION F: APPROVAL SECTION */}
                                    <div className="space-y-4 pt-4">
                                        <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                            <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">F</span>
                                            Approval Section
                                        </h3>
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                            {[
                                                { id: 'hrManager', label: 'HR Manager' },
                                                { id: 'deptHead', label: 'Department Head' },
                                                { id: 'director', label: 'Director' }
                                            ].map((role) => (
                                                <div key={role.id} className="p-4 bg-white border-2 border-slate-100 rounded space-y-3">
                                                    <h4 className="text-[10px] font-bold text-[#0d3c68] uppercase">{role.label}</h4>
                                                    <FormField label="Name:"><FormInput value={(formData.requestApprovals as any)[role.id].name} onChange={(e) => handleApprovalChange('requestApprovals', role.id, 'name', e.target.value)} /></FormField>
                                                    <FormField label="Signature:"><FormInput value={(formData.requestApprovals as any)[role.id].signature} onChange={(e) => handleApprovalChange('requestApprovals', role.id, 'signature', e.target.value)} /></FormField>
                                                    <FormField label="Date:"><FormInput type="date" value={(formData.requestApprovals as any)[role.id].date} onChange={(e) => handleApprovalChange('requestApprovals', role.id, 'date', e.target.value)} /></FormField>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex justify-end gap-2 pt-6 border-t border-slate-100">
                                        <button type="button" onClick={handleReset} className="px-6 py-2 text-xs font-bold text-white bg-red-600 rounded-[2px]">RESET FORM</button>
                                        <button type="submit" className="px-8 py-2 text-xs font-bold bg-[#0d3c68] text-white shadow-md rounded-[2px]">SAVE REQUEST</button>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                    {/* REPORT FORM SECTION */}
                                    <div className="space-y-4">
                                        <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                            <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">A</span>
                                            Candidate Summary (Final Report)
                                        </h3>
                                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                            <FormField label="Candidate Name:"><FormInput value={formData.reportCandidateName} onChange={(e) => handleChange('reportCandidateName', e.target.value)} /></FormField>
                                            <FormField label="Date of Joining:"><FormInput type="date" value={formData.reportDOJ} onChange={(e) => handleChange('reportDOJ', e.target.value)} /></FormField>
                                            <FormField label="Position:"><FormInput value={formData.reportPosition} onChange={(e) => handleChange('reportPosition', e.target.value)} /></FormField>
                                            <FormField label="Employee Code:"><FormInput value={formData.reportEmpCode} onChange={(e) => handleChange('reportEmpCode', e.target.value)} /></FormField>
                                            <FormField label="Department:"><FormSelect options={deptOptions} value={formData.reportDepartment} onChange={(e) => handleChange('reportDepartment', e.target.value)} /></FormField>
                                        </div>
                                    </div>

                                    {/* SECTION B: VERIFICATION RESULTS */}
                                    <div className="space-y-6 pt-4">
                                        <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                            <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">B</span>
                                            Verification Results
                                        </h3>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            {/* 1. ID Verification */}
                                            <div className="p-4 bg-white border border-slate-200 rounded space-y-3">
                                                <h4 className="text-[11px] font-bold text-[#0d3c68] uppercase">1. ID Verification</h4>
                                                <div className="flex gap-4">
                                                    <label className="flex items-center gap-2 cursor-pointer">
                                                        <div onClick={() => handleVerifResultChange('id', 'verified', !formData.verifResults.id.verified)}
                                                            className={cn("w-4 h-4 border flex items-center justify-center rounded-[2px]", formData.verifResults.id.verified ? "bg-[#0d3c68] border-[#0d3c68] text-white" : "bg-white border-slate-400")}
                                                        >
                                                            {formData.verifResults.id.verified && <Check className="h-3 w-3" />}
                                                        </div>
                                                        <span className="text-[10px] font-bold">Verified</span>
                                                    </label>
                                                    <label className="flex items-center gap-2 cursor-pointer">
                                                        <div onClick={() => handleVerifResultChange('id', 'discrepancy', !formData.verifResults.id.discrepancy)}
                                                            className={cn("w-4 h-4 border flex items-center justify-center rounded-[2px]", formData.verifResults.id.discrepancy ? "bg-red-600 border-red-600 text-white" : "bg-white border-slate-400")}
                                                        >
                                                            {formData.verifResults.id.discrepancy && <Check className="h-3 w-3" />}
                                                        </div>
                                                        <span className="text-[10px] font-bold">Discrepancy Found</span>
                                                    </label>
                                                </div>
                                                <FormField label="Remarks:"><FormInput value={formData.verifResults.id.remarks} onChange={(e) => handleVerifResultChange('id', 'remarks', e.target.value)} /></FormField>
                                            </div>

                                            {/* 2. Address Verification */}
                                            <div className="p-4 bg-white border border-slate-200 rounded space-y-3">
                                                <h4 className="text-[11px] font-bold text-[#0d3c68] uppercase">2. Address Verification</h4>
                                                <div className="flex gap-4">
                                                    <label className="flex items-center gap-2 cursor-pointer">
                                                        <div onClick={() => handleVerifResultChange('address', 'verified', !formData.verifResults.address.verified)}
                                                            className={cn("w-4 h-4 border flex items-center justify-center rounded-[2px]", formData.verifResults.address.verified ? "bg-[#0d3c68] border-[#0d3c68] text-white" : "bg-white border-slate-400")}
                                                        >
                                                            {formData.verifResults.address.verified && <Check className="h-3 w-3" />}
                                                        </div>
                                                        <span className="text-[10px] font-bold">Verified</span>
                                                    </label>
                                                    <label className="flex items-center gap-2 cursor-pointer">
                                                        <div onClick={() => handleVerifResultChange('address', 'discrepancy', !formData.verifResults.address.discrepancy)}
                                                            className={cn("w-4 h-4 border flex items-center justify-center rounded-[2px]", formData.verifResults.address.discrepancy ? "bg-red-600 border-red-600 text-white" : "bg-white border-slate-400")}
                                                        >
                                                            {formData.verifResults.address.discrepancy && <Check className="h-3 w-3" />}
                                                        </div>
                                                        <span className="text-[10px] font-bold">Discrepancy Found</span>
                                                    </label>
                                                </div>
                                                <FormField label="Remarks:"><FormInput value={formData.verifResults.address.remarks} onChange={(e) => handleVerifResultChange('address', 'remarks', e.target.value)} /></FormField>
                                            </div>
                                        </div>

                                        {/* 3. Education Verification */}
                                        <div className="p-4 bg-white border border-slate-200 rounded space-y-3">
                                            <h4 className="text-[11px] font-bold text-[#0d3c68] uppercase">3. Education Verification</h4>
                                            <table className="w-full text-left text-[11px] border-collapse">
                                                <thead>
                                                    <tr className="bg-slate-50">
                                                        <th className="p-2 border border-slate-200">Education</th>
                                                        <th className="p-2 border border-slate-200 text-center">Verified</th>
                                                        <th className="p-2 border border-slate-200">Remarks</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {[
                                                        { id: 'tenth', label: '10th' },
                                                        { id: 'twelfth', label: '12th' },
                                                        { id: 'graduation', label: 'Graduation' },
                                                        { id: 'postGrad', label: 'Post-Graduation' }
                                                    ].map((edu) => (
                                                        <tr key={edu.id}>
                                                            <td className="p-2 border border-slate-200 font-bold">{edu.label}</td>
                                                            <td className="p-2 border border-slate-200 text-center">
                                                                <div className="flex justify-center">
                                                                    <div onClick={() => handleNestedVerifChange('education', edu.id, 'verified', !(formData.verifResults.education as any)[edu.id].verified)}
                                                                        className={cn("w-4 h-4 border flex items-center justify-center rounded-[2px] cursor-pointer", (formData.verifResults.education as any)[edu.id].verified ? "bg-[#0d3c68] border-[#0d3c68] text-white" : "bg-white border-slate-400")}
                                                                    >
                                                                        {(formData.verifResults.education as any)[edu.id].verified && <Check className="h-3 w-3" />}
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="p-1 border border-slate-200">
                                                                <FormInput value={(formData.verifResults.education as any)[edu.id].remarks} onChange={(e) => handleNestedVerifChange('education', edu.id, 'remarks', e.target.value)} className="h-7" />
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>

                                        {/* 4. Employment Verification */}
                                        <div className="p-4 bg-white border border-slate-200 rounded space-y-3">
                                            <h4 className="text-[11px] font-bold text-[#0d3c68] uppercase">4. Employment Verification</h4>
                                            <table className="w-full text-left text-[11px] border-collapse">
                                                <thead>
                                                    <tr className="bg-slate-50">
                                                        <th className="p-2 border border-slate-200">Company</th>
                                                        <th className="p-2 border border-slate-200 text-center">Verified</th>
                                                        <th className="p-2 border border-slate-200">Remarks</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {[
                                                        { id: 'employer1', label: 'Previous Employer 1' },
                                                        { id: 'employer2', label: 'Previous Employer 2' }
                                                    ].map((emp) => (
                                                        <tr key={emp.id}>
                                                            <td className="p-2 border border-slate-200 font-bold">{emp.label}</td>
                                                            <td className="p-2 border border-slate-200 text-center">
                                                                <div className="flex justify-center">
                                                                    <div onClick={() => handleNestedVerifChange('employment', emp.id, 'verified', !(formData.verifResults.employment as any)[emp.id].verified)}
                                                                        className={cn("w-4 h-4 border flex items-center justify-center rounded-[2px] cursor-pointer", (formData.verifResults.employment as any)[emp.id].verified ? "bg-[#0d3c68] border-[#0d3c68] text-white" : "bg-white border-slate-400")}
                                                                    >
                                                                        {(formData.verifResults.employment as any)[emp.id].verified && <Check className="h-3 w-3" />}
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="p-1 border border-slate-200">
                                                                <FormInput value={(formData.verifResults.employment as any)[emp.id].remarks} onChange={(e) => handleNestedVerifChange('employment', emp.id, 'remarks', e.target.value)} className="h-7" />
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>

                                        {/* 5. Reference Check */}
                                        <div className="p-4 bg-white border border-slate-200 rounded space-y-4">
                                            <h4 className="text-[11px] font-bold text-[#0d3c68] uppercase">5. Reference Check</h4>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <div className="space-y-3">
                                                    <FormField label="Reference 1 Outcome:">
                                                        <FormRadioGroup
                                                            name="ref1Outcome"
                                                            options={[
                                                                { value: 'Positive', label: 'Positive' },
                                                                { value: 'Neutral', label: 'Neutral' },
                                                                { value: 'Negative', label: 'Negative' }
                                                            ]}
                                                            value={formData.verifResults.reference.ref1.outcome}
                                                            onChange={(val) => handleNestedVerifChange('reference', 'ref1', 'outcome', val)}
                                                        />
                                                    </FormField>
                                                    <FormField label="Comments:"><FormTextarea rows={2} value={formData.verifResults.reference.ref1.comments} onChange={(e) => handleNestedVerifChange('reference', 'ref1', 'comments', e.target.value)} /></FormField>
                                                </div>
                                                <div className="space-y-3">
                                                    <FormField label="Reference 2 Outcome:">
                                                        <FormRadioGroup
                                                            name="ref2Outcome"
                                                            options={[
                                                                { value: 'Positive', label: 'Positive' },
                                                                { value: 'Neutral', label: 'Neutral' },
                                                                { value: 'Negative', label: 'Negative' }
                                                            ]}
                                                            value={formData.verifResults.reference.ref2.outcome}
                                                            onChange={(val) => handleNestedVerifChange('reference', 'ref2', 'outcome', val)}
                                                        />
                                                    </FormField>
                                                    <FormField label="Comments:"><FormTextarea rows={2} value={formData.verifResults.reference.ref2.comments} onChange={(e) => handleNestedVerifChange('reference', 'ref2', 'comments', e.target.value)} /></FormField>
                                                </div>
                                            </div>
                                        </div>

                                        {/* 6. Criminal / Police Verification */}
                                        <div className="p-4 bg-white border border-slate-200 rounded space-y-3">
                                            <h4 className="text-[11px] font-bold text-[#0d3c68] uppercase">6. Criminal / Police Verification</h4>
                                            <div className="flex gap-4">
                                                <label className="flex items-center gap-2 cursor-pointer">
                                                    <div onClick={() => handleVerifResultChange('criminal', 'clear', !formData.verifResults.criminal.clear)}
                                                        className={cn("w-4 h-4 border flex items-center justify-center rounded-[2px]", formData.verifResults.criminal.clear ? "bg-green-600 border-green-600 text-white" : "bg-white border-slate-400")}
                                                    >
                                                        {formData.verifResults.criminal.clear && <Check className="h-3 w-3" />}
                                                    </div>
                                                    <span className="text-[10px] font-bold">Clear</span>
                                                </label>
                                                <label className="flex items-center gap-2 cursor-pointer">
                                                    <div onClick={() => handleVerifResultChange('criminal', 'recordFound', !formData.verifResults.criminal.recordFound)}
                                                        className={cn("w-4 h-4 border flex items-center justify-center rounded-[2px]", formData.verifResults.criminal.recordFound ? "bg-red-600 border-red-600 text-white" : "bg-white border-slate-400")}
                                                    >
                                                        {formData.verifResults.criminal.recordFound && <Check className="h-3 w-3" />}
                                                    </div>
                                                    <span className="text-[10px] font-bold">Record Found</span>
                                                </label>
                                            </div>
                                            <FormField label="Details:"><FormInput value={formData.verifResults.criminal.details} onChange={(e) => handleVerifResultChange('criminal', 'details', e.target.value)} /></FormField>
                                        </div>
                                    </div>

                                    {/* SECTION C: VERIFICATION SUMMARY */}
                                    <div className="space-y-4 pt-4">
                                        <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                            <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">C</span>
                                            Verification Summary
                                        </h3>
                                        <div className="p-4 bg-slate-50 border border-slate-200 rounded space-y-4">
                                            <FormField label="Overall Result:">
                                                <FormRadioGroup
                                                    name="overallResult"
                                                    options={[
                                                        { value: 'Verified – Clear', label: 'Verified – Clear' },
                                                        { value: 'Verified – Minor Observations', label: 'Verified – Minor Observations' },
                                                        { value: 'Discrepancies Found', label: 'Discrepancies Found' },
                                                        { value: 'Rejected – Major Issues', label: 'Rejected – Major Issues' }
                                                    ]}
                                                    value={formData.verifSummary.overallResult}
                                                    onChange={(val) => handleNestedChange('verifSummary', 'overallResult', val)}
                                                    className="grid grid-cols-2 gap-4"
                                                />
                                            </FormField>
                                            <FormField label="HR Overall Remark:"><FormTextarea rows={3} value={formData.verifSummary.hrRemark} onChange={(e) => handleNestedChange('verifSummary', 'hrRemark', e.target.value)} /></FormField>
                                        </div>
                                    </div>

                                    {/* SECTION D: FINAL APPROVAL */}
                                    <div className="space-y-4 pt-4">
                                        <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                            <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">D</span>
                                            Final Approval
                                        </h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-3 p-4 border border-slate-200 rounded">
                                                <h4 className="text-[11px] font-bold text-[#0d3c68] uppercase">HR Manager</h4>
                                                <FormField label="Name:"><FormInput value={formData.reportApprovals.hrManager.name} onChange={(e) => handleApprovalChange('reportApprovals', 'hrManager', 'name', e.target.value)} /></FormField>
                                                <FormField label="Signature:"><FormInput value={formData.reportApprovals.hrManager.signature} onChange={(e) => handleApprovalChange('reportApprovals', 'hrManager', 'signature', e.target.value)} /></FormField>
                                                <FormField label="Date:"><FormInput type="date" value={formData.reportApprovals.hrManager.date} onChange={(e) => handleApprovalChange('reportApprovals', 'hrManager', 'date', e.target.value)} /></FormField>
                                            </div>
                                            <div className="space-y-3 p-4 border border-slate-200 rounded">
                                                <h4 className="text-[11px] font-bold text-[#0d3c68] uppercase">Director</h4>
                                                <FormField label="Name:"><FormInput value={formData.reportApprovals.director.name} onChange={(e) => handleApprovalChange('reportApprovals', 'director', 'name', e.target.value)} /></FormField>
                                                <FormField label="Signature:"><FormInput value={formData.reportApprovals.director.signature} onChange={(e) => handleApprovalChange('reportApprovals', 'director', 'signature', e.target.value)} /></FormField>
                                                <FormField label="Date:"><FormInput type="date" value={formData.reportApprovals.director.date} onChange={(e) => handleApprovalChange('reportApprovals', 'director', 'date', e.target.value)} /></FormField>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex justify-end gap-2 pt-6 border-t border-slate-100">
                                        <button type="button" onClick={handleReset} className="px-6 py-2 text-xs font-bold text-white bg-red-600 rounded-[2px]">RESET FORM</button>
                                        <button type="submit" className="px-8 py-2 text-xs font-bold bg-[#0d3c68] text-white shadow-md rounded-[2px]">SAVE REPORT</button>
                                    </div>
                                </div>
                            )}
                        </form>
                    </div>
                ) : (
                    /* DATA TABLE VIEW */
                    <div className="p-0">
                        <div className="toolbar px-5 py-3 bg-slate-50/30 flex items-center justify-between border-b border-slate-100">
                            <div className="search-input flex-1 max-w-sm">
                                <Search className="h-4 w-4 text-slate-400" />
                                <input
                                    type="text"
                                    className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-slate-400"
                                    placeholder={`Search ${activeTab === 'request' ? 'Requests' : 'Reports'}...`}
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <div className="text-xs text-slate-500 font-medium">
                                Showing {filteredRecords.length} of {records.filter(r => r.type === activeTab).length} records
                            </div>
                        </div>

                        <DataTable
                            columns={[
                                {
                                    key: 'sno', label: 'S.No', width: '60px', align: 'center',
                                    render: (_: any, __: any, index: number) => <span className="text-slate-500 font-medium">{index + 1}</span>
                                },
                                { key: 'candidateName', label: 'Candidate Name', width: '180px' },
                                { key: 'position', label: 'Position', width: '130px' },
                                {
                                    key: 'mobileNo',
                                    label: 'Phone Number',
                                    width: '120px',
                                },
                                {
                                    key: 'emailId',
                                    label: 'Email',
                                    width: '200px',
                                    render: (val: any) => (
                                        <a href={`mailto:${val}`} className="text-[#0d3c68] hover:underline transition-all block truncate">
                                            {val}
                                        </a>
                                    )
                                },
                                { key: 'department', label: 'Department', width: '120px' },
                                {
                                    key: 'status', label: 'Status', width: '100px', align: 'center',
                                    render: (val: any, row: any) => (
                                        <div className="relative inline-block">
                                            <select
                                                value={val}
                                                onChange={(e) => handleStatusChange(row._id, e.target.value)}
                                                className={cn("appearance-none cursor-pointer pl-2 pr-7 py-1 rounded-[2px] text-[10px] font-bold uppercase tracking-wider transition-all border outline-none",
                                                    val === 'active' ? "bg-green-50 text-green-700 border-green-200" : "bg-red-50 text-red-700 border-red-200"
                                                )}
                                            >
                                                <option value="active">Active</option>
                                                <option value="inactive">Inactive</option>
                                            </select>
                                            <ChevronDown size={10} className={cn("absolute right-2 top-1/2 -translate-y-1/2", val === 'active' ? "text-green-700" : "text-red-700")} />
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
                            onView={(row) => navigate(`/hiring/step-8/view/${row._id}`)}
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
                )}
            </div>
        </div>
    );
}
