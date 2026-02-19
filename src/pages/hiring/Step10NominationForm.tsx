import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Users, FileCheck, Save, RotateCcw, Search, Plus, ChevronDown
} from 'lucide-react';
import { FormField, FormInput, FormSelect, FormRadioGroup, FormTextarea, FormCheckbox } from '@/components/common/FormComponents';
import { PageHeader } from '@/components/common/PageHeader';
import { PrintButton } from '@/components/common/PrintButton';
import { PrintHeader } from '@/components/common/PrintHeader';
import { DataTable } from '@/components/common/DataTable';
import { DEPARTMENTS } from '@/utils/constants';
import { showSuccessAlert, showErrorAlert } from '@/utils/alerts';
import { cn } from '@/lib/utils';
import { nominationApi } from '@/lib/api';

export function Step10NominationForm() {
    const navigate = useNavigate();
    const [showForm, setShowForm] = useState(false);
    const [nominations, setNominations] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        // Employee Details
        employeeName: '',
        empCode: '',
        designation: '',
        department: '',
        fatherHusbandSpouse: '',
        dob: '',
        gender: '',
        mobileNumber: '',
        emailId: '',
        dateOfJoining: '',

        // Nominee 1 (Mandatory)
        nominee1FullName: '',
        nominee1Relationship: '',
        nominee1Dob: '',
        nominee1Mobile: '',
        nominee1Address: '',
        nominee1Percentage: '100',

        // Nominee 2 (Optional)
        nominee2FullName: '',
        nominee2Relationship: '',
        nominee2Dob: '',
        nominee2Mobile: '',
        nominee2Address: '',
        nominee2Percentage: '',

        // Guardian Details (if nominee is minor)
        guardianName: '',
        guardianMobile: '',
        guardianRelationship: '',
        guardianAddress: '',

        // Documents Submitted
        docs: {
            aadhaarNominee: false,
            aadhaarGuardian: false,
            aadhaarEmployee: false,
            other: false,
        },
        otherDocText: '',

        // Employee Declaration
        employeeSignatureDate: '',

        // HR Verification
        verifiedBy: '',
        verifierRemarks: '',
        verifierDate: '',

        // HR Department
        hrRemarks: '',
        hrDate: '',
    });

    useEffect(() => {
        fetchNominations();
    }, []);

    const fetchNominations = async () => {
        try {
            setLoading(true);
            const data = await nominationApi.getAll();
            setNominations(data);
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to load nomination forms');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleDocChange = (field: string, value: boolean) => {
        setFormData(prev => ({
            ...prev,
            docs: { ...prev.docs, [field]: value }
        }));
    };

    const handleSave = async () => {
        try {
            if ((formData as any)._id) {
                await nominationApi.update((formData as any)._id, formData);
                showSuccessAlert('Nomination Updated', 'Nomination details have been updated successfully.');
            } else {
                await nominationApi.create(formData);
                showSuccessAlert('Nomination Saved', 'Nomination details have been recorded successfully.');
            }
            setShowForm(false);
            fetchNominations();
        } catch (error: any) {
            showErrorAlert('Error', error.message || 'Failed to save nomination form');
        }
    };

    const handleStatusChange = async (id: string, newStatus: string) => {
        try {
            await nominationApi.update(id, { status: newStatus });
            fetchNominations();
            showSuccessAlert('Status Updated', 'Record status has been updated successfully.');
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to update status');
        }
    };

    const SectionHeader = ({ id, title, subText }: { id: number, title: string, subText?: string }) => (
        <div className="flex items-center justify-between border-b border-slate-100 pb-1 mb-4">
            <h3 className="text-xs font-bold text-slate-900 flex items-center gap-2 uppercase tracking-wide">
                <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">{id}</span>
                {title}
            </h3>
            {subText && <span className="text-[10px] text-slate-500 font-medium italic">{subText}</span>}
        </div>
    );

    const deptOptions = DEPARTMENTS.map(dept => ({ value: dept, label: dept }));

    return (
        <div className="page-container bg-slate-50/50 min-h-screen pb-10">
            <PageHeader
                title="NOMINATION FORM"
                rightElement={
                    <div className="flex items-center gap-2 no-print">
                        {!showForm && (
                            <button
                                onClick={() => {
                                    setFormData({
                                        employeeName: '', empCode: '', designation: '', department: '', fatherHusbandSpouse: '', dob: '', gender: '',
                                        mobileNumber: '', emailId: '', dateOfJoining: '', nominee1FullName: '', nominee1Relationship: '', nominee1Dob: '', nominee1Mobile: '',
                                        nominee1Address: '', nominee1Percentage: '100', nominee2FullName: '', nominee2Relationship: '', nominee2Dob: '',
                                        nominee2Mobile: '', nominee2Address: '', nominee2Percentage: '', guardianName: '', guardianMobile: '',
                                        guardianRelationship: '', guardianAddress: '', docs: { aadhaarNominee: false, aadhaarGuardian: false, aadhaarEmployee: false, other: false }, otherDocText: '',
                                        employeeSignatureDate: '', verifiedBy: '', verifierRemarks: '', verifierDate: '', hrRemarks: '', hrDate: ''
                                    } as any);
                                    setShowForm(true);
                                }}
                                className="btn btn-sm bg-green-700 text-white hover:bg-green-800 rounded-[2px] font-bold h-8 px-4 flex items-center gap-2"
                            >
                                <Plus className="h-4 w-4" />
                                <span>NEW NOMINATION</span>
                            </button>
                        )}
                        <PrintButton />
                    </div>
                }
            />

            <PrintHeader
                title="Step 10 - Nomination Form"
                subtitle="(For HR Records & Statutory Compliance)"
            />

            {showForm ? (
                <div className="section-card shadow-sm border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300 no-print">
                    <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                        <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                            <FileCheck className="h-4 w-4 text-[#0d3c68]" />
                            Employee Nomination Details
                        </h2>
                        <button
                            onClick={() => setShowForm(false)}
                            className="text-[11px] font-bold text-red-500 hover:text-red-700 uppercase tracking-tight"
                        >
                            Cancel
                        </button>
                    </div>

                    <div className="p-3 space-y-4">
                        {/* 1. EMPLOYEE DETAILS */}
                        <SectionHeader id={1} title="Employee Details" />
                        <div className="grid grid-cols-1 md:grid-cols-5 print:grid-cols-2 gap-4">
                            <FormField label="1. Employee Name:" required>
                                <FormInput
                                    value={formData.employeeName}
                                    onChange={(e) => handleChange("employeeName", e.target.value)}
                                    required
                                />
                            </FormField>

                            <FormField label="EMP Code (HR):">
                                <FormInput
                                    value={formData.empCode}
                                    onChange={(e) => handleChange("empCode", e.target.value)}
                                />
                            </FormField>

                            <FormField label="2. Designation:" required>
                                <FormInput
                                    value={formData.designation}
                                    onChange={(e) => handleChange("designation", e.target.value)}
                                    required
                                />
                            </FormField>

                            <FormField label="Department:" required>
                                <FormSelect
                                    options={deptOptions}
                                    value={formData.department}
                                    onChange={(e) => handleChange("department", e.target.value)}
                                    required
                                />
                            </FormField>

                            <FormField label="3. Father's / Spouse Name:">
                                <FormInput
                                    value={formData.fatherHusbandSpouse}
                                    onChange={(e) => handleChange("fatherHusbandSpouse", e.target.value)}
                                />
                            </FormField>

                            <FormField label="4. Date of Birth:" required>
                                <FormInput
                                    type="date"
                                    value={formData.dob}
                                    onChange={(e) => handleChange("dob", e.target.value)}
                                    required
                                />
                            </FormField>

                            <FormField label="Gender:" required>
                                <FormSelect
                                    value={formData.gender}
                                    onChange={(e) => handleChange("gender", e.target.value)}
                                    options={[
                                        { value: "Male", label: "Male" },
                                        { value: "Female", label: "Female" },
                                        { value: "Other", label: "Other" },
                                    ]}
                                    required
                                />
                            </FormField>

                            <FormField label="5. Date of Joining:">
                                <FormInput
                                    type="date"
                                    value={formData.dateOfJoining}
                                    onChange={(e) => handleChange("dateOfJoining", e.target.value)}
                                />
                            </FormField>

                            <FormField label="6. Mobile Number:" required>
                                <FormInput
                                    type="tel"
                                    value={formData.mobileNumber}
                                    onChange={(e) => handleChange("mobileNumber", e.target.value)}
                                    required
                                />
                            </FormField>

                            <FormField label="Email ID:" required>
                                <FormInput
                                    type="email"
                                    value={formData.emailId}
                                    onChange={(e) => handleChange("emailId", e.target.value)}
                                    required
                                />
                            </FormField>
                        </div>

                        {/* 2. NOMINEE DETAILS */}
                        <div className="space-y-4">
                            <SectionHeader
                                id={2}
                                title="Nominee Details"
                                subText="In case of death/accident, benefits will be paid to the nominee"
                            />

                            <div className="bg-slate-50/30 p-4 rounded border border-slate-200 space-y-4">
                                <h4 className="text-[11px] font-bold text-slate-900 uppercase border-l-2 border-[#0d3c68] pl-2">
                                    Nominee 1 (Mandatory)
                                </h4>

                                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                    {/* ✅ Row 1 (4 boxes) */}
                                    <FormField label="1. Full Name:" required>
                                        <FormInput
                                            value={formData.nominee1FullName}
                                            onChange={(e) => handleChange("nominee1FullName", e.target.value)}
                                            required
                                            className=""
                                        />
                                    </FormField>
                                    <FormField label="Relationship with Employee:" required>
                                        <FormInput
                                            value={formData.nominee1Relationship}
                                            onChange={(e) => handleChange("nominee1Relationship", e.target.value)}
                                            required
                                            className=""
                                        />
                                    </FormField>
                                    <FormField label="2. Date of Birth:" required>
                                        <FormInput
                                            type="date"
                                            value={formData.nominee1Dob}
                                            onChange={(e) => handleChange("nominee1Dob", e.target.value)}
                                            required
                                            className=""
                                        />
                                    </FormField>
                                    <FormField label="Mobile Number:" required>
                                        <FormInput
                                            type="tel"
                                            value={formData.nominee1Mobile}
                                            onChange={(e) => handleChange("nominee1Mobile", e.target.value)}
                                            required
                                            className=""
                                        />
                                    </FormField>
                                    {/* ✅ Row 2 (Address small + Percentage in same row) */}
                                    <FormField label="3. Address:" required className="md:col-span-2">
                                        <FormInput
                                            value={formData.nominee1Address}
                                            onChange={(e) => handleChange("nominee1Address", e.target.value)}
                                            required
                                            className=""
                                        />
                                    </FormField>
                                    <FormField label="4. Percentage of Benefit:" required>
                                        <FormInput
                                            value={formData.nominee1Percentage}
                                            onChange={(e) => handleChange("nominee1Percentage", e.target.value)}
                                            required
                                            className=""
                                        />
                                    </FormField>
                                </div>
                            </div>

                            <div className="bg-slate-50/30 p-4 rounded border border-slate-200 space-y-4">
                                <h4 className="text-[11px] font-bold text-slate-900 uppercase border-l-2 border-slate-400 pl-2">Nominee 2 (Optional)</h4>
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                    {/* Row 1: 4 fields */}
                                    <FormField label="1. Full Name:">
                                        <FormInput value={formData.nominee2FullName} onChange={(e) => handleChange('nominee2FullName', e.target.value)} />
                                    </FormField>
                                    <FormField label="Relationship with Employee:">
                                        <FormInput value={formData.nominee2Relationship} onChange={(e) => handleChange('nominee2Relationship', e.target.value)} />
                                    </FormField>
                                    <FormField label="2. Date of Birth:">
                                        <FormInput type="date" value={formData.nominee2Dob} onChange={(e) => handleChange('nominee2Dob', e.target.value)} />
                                    </FormField>
                                    <FormField label="Mobile Number:">
                                        <FormInput type="tel" value={formData.nominee2Mobile} onChange={(e) => handleChange('nominee2Mobile', e.target.value)} />
                                    </FormField>
                                    {/* Row 2: Address and Percentage */}
                                    <FormField label="4. Percentage of Benefit:">
                                        <FormInput value={formData.nominee2Percentage} onChange={(e) => handleChange('nominee2Percentage', e.target.value)} />
                                    </FormField>
                                    <FormField label="3. Address:" className="md:col-span-2">
                                        <FormInput value={formData.nominee2Address} onChange={(e) => handleChange('nominee2Address', e.target.value)} />
                                    </FormField>

                                </div>
                            </div>
                        </div>

                        {/* 3. GUARDIAN DETAILS */}
                        <div className="space-y-4">
                            <SectionHeader id={3} title="Guardian Details (If Nominee is a Minor)" subText="Fill only if any nominee is below 18 years" />
                            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                                <FormField label="1. Guardian Name:">
                                    <FormInput value={formData.guardianName} onChange={(e) => handleChange('guardianName', e.target.value)} />
                                </FormField>
                                <FormField label="Mobile Number:">
                                    <FormInput type="tel" value={formData.guardianMobile} onChange={(e) => handleChange('guardianMobile', e.target.value)} />
                                </FormField>
                                <FormField label="3. Address:" className="md:col-span-1">
                                    <FormInput value={formData.guardianAddress} onChange={(e) => handleChange('guardianAddress', e.target.value)} />
                                </FormField>
                                <FormField label="2. Relationship with Minor Nominee:" className="md:col-span-2">
                                    <FormInput value={formData.guardianRelationship} onChange={(e) => handleChange('guardianRelationship', e.target.value)} />
                                </FormField>
                            </div>
                        </div>

                        {/* 4. DOCUMENTS SUBMITTED */}
                        <div className="space-y-4">
                            <SectionHeader id={4} title="Documents Submitted" />
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-0">
                                <FormCheckbox
                                    label="Aadhaar of Nominee(s)"
                                    checked={formData.docs.aadhaarNominee}
                                    onChange={(e) => handleDocChange('aadhaarNominee', e.target.checked)}
                                />
                                <FormCheckbox className='col-span-1'
                                    label="Aadhaar of Guardian (if applicable)"
                                    checked={formData.docs.aadhaarGuardian}
                                    onChange={(e) => handleDocChange('aadhaarGuardian', e.target.checked)}
                                />
                                <FormCheckbox
                                    label="Employee's Aadhaar"
                                    checked={formData.docs.aadhaarEmployee}
                                    onChange={(e) => handleDocChange('aadhaarEmployee', e.target.checked)}
                                />
                                <div className="flex items-center gap-0">
                                    <FormCheckbox
                                        label="Any Other:"
                                        checked={formData.docs.other}
                                        onChange={(e) => handleDocChange('other', e.target.checked)}
                                        className="min-w-fit"
                                    />
                                    {formData.docs.other && (
                                        <FormInput
                                            placeholder="Specify Document Name"
                                            value={formData.otherDocText}
                                            onChange={(e) => handleChange('otherDocText', e.target.value)}
                                            className="h-7"
                                        />
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* 5. EMPLOYEE DECLARATION */}
                        <div className="space-y-4 pt-4">
                            <SectionHeader id={5} title="Employee Declaration" />
                            <div className="bg-slate-50/50 p-4 rounded border border-slate-100 space-y-4">
                                <p className="text-[12px] text-slate-600 italic leading-relaxed">
                                    I hereby declare that the above-mentioned nominee(s) are appointed by me to receive any amount or benefit payable by Namo Gange Wellness Pvt. Ltd. in the event of my death or permanent disability.
                                    I confirm that the information provided is true, correct, and complete. I will inform HR immediately in case of any change in nominee details.
                                </p>
                                <div className="grid grid-cols-2 gap-8">
                                    <div className="pt-5 border-b border-slate-300 text-center">
                                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Employee Signature</span>
                                    </div>
                                    <FormField label="Date:">
                                        <FormInput type="date" value={formData.employeeSignatureDate} onChange={(e) => handleChange('employeeSignatureDate', e.target.value)} />
                                    </FormField>
                                </div>
                            </div>
                        </div>

                        {/* 6. HR SECTION (Verifier review) */}
                        <div className="space-y-4 pt-4 border-t border-slate-100">
                            <SectionHeader id={6} title="HR Section (Verifier review)" />
                            <div className="grid grid-cols-4 gap-4">
                                <FormField label="• Document Verified By (Name):">
                                    <FormInput value={formData.verifiedBy} onChange={(e) => handleChange('verifiedBy', e.target.value)} />
                                </FormField>
                                <FormField label="• Verifier Remarks (if any):">
                                    <FormInput value={formData.verifierRemarks} onChange={(e) => handleChange('verifierRemarks', e.target.value)} />
                                </FormField>
                                <div className="pt-5 border-b border-slate-300 text-center">
                                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Verifier Signature</span>
                                </div>
                                <FormField label="Date:">
                                    <FormInput type="date" value={formData.verifierDate} onChange={(e) => handleChange('verifierDate', e.target.value)} />
                                </FormField>
                            </div>
                        </div>

                        {/* 7. HR DEPARTMENT */}
                        <div className="space-y-4 pt-4 border-t border-slate-100">
                            <SectionHeader id={7} title="HR Department" />
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <FormField label="• HR Remarks (if any):" className="md:col-span-1">
                                    <FormInput type="date" value={formData.hrRemarks} onChange={(e) => handleChange('hrRemarks', e.target.value)} />
                                </FormField>
                                <div className="pt-5 border-b border-slate-300 text-center">
                                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">HR Signature</span>
                                </div>
                                <FormField label="Date:">
                                    <FormInput type="date" value={formData.hrDate} onChange={(e) => handleChange('hrDate', e.target.value)} />
                                </FormField>
                            </div>

                            {/* FORM FOOTER */}
                            <div className="flex flex-col sm:flex-row justify-end items-center gap-2 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setFormData({
                                        ...formData,
                                        _id: undefined,
                                        employeeName: '', empCode: '', designation: '', department: '', fatherHusbandSpouse: '', dob: '', gender: '',
                                        mobileNumber: '', emailId: '', dateOfJoining: '', nominee1FullName: '', nominee1Relationship: '', nominee1Dob: '', nominee1Mobile: '',
                                        nominee1Address: '', nominee1Percentage: '100', nominee2FullName: '', nominee2Relationship: '', nominee2Dob: '',
                                        nominee2Mobile: '', nominee2Address: '', nominee2Percentage: '', guardianName: '', guardianMobile: '',
                                        guardianRelationship: '', guardianAddress: '', docs: { aadhaarNominee: false, aadhaarGuardian: false, aadhaarEmployee: false, other: false }, otherDocText: '',
                                        employeeSignatureDate: '', verifiedBy: '', verifierRemarks: '', verifierDate: '', hrRemarks: '', hrDate: ''
                                    } as any)}
                                    className="group flex items-center gap-2 px-5 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 transition-all rounded-[2px]"
                                >
                                    <RotateCcw className="h-3.5 w-3.5 transition-transform group-hover:-rotate-45" />
                                    RESET FORM
                                </button>
                                <button
                                    onClick={handleSave}
                                    className="flex items-center gap-2 px-8 py-2 text-xs font-bold bg-[#0d3c68] text-white hover:bg-[#0a2e50] shadow-md hover:shadow-lg transition-all rounded-[2px] tracking-wide"
                                >
                                    <Save className="h-4 w-4" />
                                    SAVE NOMINATION
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="section-card no-print animate-in fade-in duration-500 shadow-sm border-slate-200">
                    <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                        <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                            <Users className="h-4 w-4 text-[#0d3c68]" />
                            Nomination Records
                        </h2>
                    </div>
                    <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-4">
                        <div className="flex-1 max-w-sm relative">
                            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                            <input
                                type="text"
                                className="w-full h-8 pl-9 pr-4 text-[12px] border border-slate-200 rounded-[2px] focus:outline-none focus:ring-1 focus:ring-[#0d3c68] focus:border-[#0d3c68] transition-all"
                                placeholder="Search records..."
                            />
                        </div>
                        <div className="text-[11px] font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full uppercase tracking-tight">
                            Total: {nominations.length} {nominations.length === 1 ? 'Employee' : 'Employees'}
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
                                { key: 'employeeName', label: 'Employee Name', width: '200px' },
                                { key: 'designation', label: 'Position', width: '180px' },
                                { key: 'department', label: 'Department', width: '150px' },
                                {
                                    key: 'mobileNumber',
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
                                { key: 'empCode', label: 'EMP Code', width: '100px' },
                                { key: 'nominee1', label: 'Nominee 1', width: '180px' },
                                { key: 'nominee2', label: 'Nominee 2', width: '180px' },
                                {
                                    key: 'approvalStatus',
                                    label: 'Verification',
                                    width: '130px',
                                    align: 'center',
                                    render: (val: any) => (
                                        <span className={cn(
                                            "text-[10px] font-bold px-2.5 py-1 rounded-[4px] border uppercase tracking-wider",
                                            val === 'Verified' ? "text-green-700 bg-green-50 border-green-200" :
                                                val === 'Approved' ? "text-blue-700 bg-blue-50 border-blue-200" :
                                                    "text-yellow-700 bg-yellow-50 border-yellow-200"
                                        )}>
                                            {val || 'Pending'}
                                        </span>
                                    )
                                },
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
                                                onChange={(e) => {
                                                    // Assuming we add a handleStatusChange function. 
                                                    // Since I can't add the function definition here easily in one go, I'll rely on a second replace or multi-replace.
                                                    // For now, I'll use a placeholder or assume `handleStatusChange` exists. 
                                                    // Wait, I need to add `handleStatusChange` to the component body first.
                                                    // I will do that in a separate step or stick to the replace block.
                                                    // I'll call `handleStatusChange(row.id, e.target.value)`
                                                    handleStatusChange(row.id, e.target.value);
                                                }}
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
                            data={nominations.map((nom) => ({
                                ...nom,
                                id: nom._id,
                                nominee1: nom.nominee1FullName || '-',
                                nominee2: nom.nominee2FullName || '-',
                            }))}
                            onEdit={(row) => {
                                setFormData({
                                    ...row,
                                    _id: row.id, // Ensure _id is passed from the mapped id
                                    docs: row.docs || {
                                        aadhaarNominee: false,
                                        aadhaarGuardian: false,
                                        aadhaarEmployee: false,
                                        other: false,
                                    }
                                });
                                setShowForm(true);
                            }}
                            onDelete={() => { }}
                            onView={(row) => navigate(`/hiring/step-10/view/${row.id}`)}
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
