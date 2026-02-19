import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Phone, Save, RotateCcw, Search, Plus, ChevronDown, FileText, User, HeartPulse
} from 'lucide-react';
import { FormField, FormInput, FormSelect, FormTextarea, FormRadioGroup, FormCheckbox } from '@/components/common/FormComponents';
import { PageHeader } from '@/components/common/PageHeader';
import { PrintButton } from '@/components/common/PrintButton';
import { PrintHeader } from '@/components/common/PrintHeader';
import { DataTable } from '@/components/common/DataTable';
import { DEPARTMENTS } from '@/utils/constants';
import { showSuccessAlert, showErrorAlert } from '@/utils/alerts';
import { cn } from '@/lib/utils';
import { emergencyContactApi } from '@/lib/api';

export function Step12EmergencyContact() {
    const navigate = useNavigate();
    const [showForm, setShowForm] = useState(false);
    const [records, setRecords] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        // 1. Employee Details
        employeeName: '',
        empCode: '',
        designation: '',
        department: '',
        dateOfJoining: '',
        workLocation: 'Mohan Nagar, Ghaziabad',

        // 2. Primary Emergency Contact
        primaryName: '',
        primaryRelation: '',
        primaryMobile: '',
        primaryAlternateNo: '',
        primaryAddress: '',

        // 3. Secondary Emergency Contact (Optional)
        secondaryName: '',
        secondaryRelation: '',
        secondaryMobile: '',
        secondaryAlternateNo: '',
        secondaryAddress: '',

        // 4. Medical Information
        bloodGroup: '',
        knownMedicalConditions: 'No',
        allergies: 'No',
        regularMedication: 'No',

        // 5. Documents and Declaration
        docs: {
            aadhaarNominee: false,
            aadhaarGuardian: false,
            aadhaarEmployee: false,
            other: false
        },
        otherDocText: '',
        employeeSignatureDate: '',

        // 7. HR Verification Section
        verifiedBy: '',
        verificationDate: '',
        hrRemarks: '',
    });

    useEffect(() => {
        fetchRecords();
    }, []);

    const fetchRecords = async () => {
        try {
            setLoading(true);
            const data = await emergencyContactApi.getAll();
            setRecords(data);
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to load emergency contact records');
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
                await emergencyContactApi.update((formData as any)._id, formData);
                showSuccessAlert('Details Updated', 'Emergency contact details have been updated successfully.');
            } else {
                await emergencyContactApi.create(formData);
                showSuccessAlert('Details Saved', 'Emergency contact details have been recorded successfully.');
            }
            setShowForm(false);
            fetchRecords();
        } catch (error: any) {
            showErrorAlert('Error', error.message || 'Failed to save details');
        }
    };

    const handleStatusChange = async (id: string, newStatus: string) => {
        try {
            await emergencyContactApi.update(id, { status: newStatus });
            fetchRecords();
            showSuccessAlert('Status Updated', 'Record status has been updated successfully.');
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to update status');
        }
    };

    // Reusable Section Header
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
                title="EMERGENCY CONTACT FORM"
                rightElement={
                    <div className="flex items-center gap-2 no-print">
                        {!showForm && (
                            <button
                                onClick={() => {
                                    setFormData({
                                        employeeName: '', empCode: '', designation: '', department: '', dateOfJoining: '', workLocation: 'Mohan Nagar, Ghaziabad',
                                        primaryName: '', primaryRelation: '', primaryMobile: '', primaryAlternateNo: '', primaryAddress: '',
                                        secondaryName: '', secondaryRelation: '', secondaryMobile: '', secondaryAlternateNo: '', secondaryAddress: '',
                                        bloodGroup: '', knownMedicalConditions: 'No', allergies: 'No', regularMedication: 'No',
                                        docs: { aadhaarNominee: false, aadhaarGuardian: false, aadhaarEmployee: false, other: false }, otherDocText: '',
                                        employeeSignatureDate: '', verifiedBy: '', verificationDate: '', hrRemarks: ''
                                    } as any);
                                    setShowForm(true);
                                }}
                                className="btn btn-sm bg-green-700 text-white hover:bg-green-800 rounded-[2px] font-bold h-8 px-4 flex items-center gap-2"
                            >
                                <Plus className="h-4 w-4" />
                                <span>NEW ENTRY</span>
                            </button>
                        )}
                        <PrintButton />
                    </div>
                }
            />

            <PrintHeader
                title="Step 12 - Emergency Contact Details Form"
                subtitle="(To be filled by the employee at the time of joining)"
            />

            {showForm ? (
                <div className="section-card shadow-sm border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300 no-print">
                    <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                        <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                            <Phone className="h-4 w-4 text-[#0d3c68]" />
                            Emergency Contact Details
                        </h2>
                        <button
                            onClick={() => setShowForm(false)}
                            className="text-[11px] font-bold text-red-500 hover:text-red-700 uppercase tracking-tight"
                        >
                            Cancel
                        </button>
                    </div>

                    <div className="p-5 space-y-2">
                        {/* 1. EMPLOYEE DETAILS */}
                        <div className="space-y-4">
                            <SectionHeader id={1} title="Employee Details" />
                            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                                <FormField label="1. Employee Name:">
                                    <FormInput value={formData.employeeName} onChange={(e) => handleChange('employeeName', e.target.value)} />
                                </FormField>
                                <FormField label="Employee Code (HR):">
                                    <FormInput value={formData.empCode} onChange={(e) => handleChange('empCode', e.target.value)} />
                                </FormField>
                                <FormField label="2. Designation:">
                                    <FormInput value={formData.designation} onChange={(e) => handleChange('designation', e.target.value)} />
                                </FormField>
                                <FormField label="Department:">
                                    <FormSelect options={deptOptions} value={formData.department} onChange={(e) => handleChange('department', e.target.value)} />
                                </FormField>
                                <FormField label="3. Date of Joining:">
                                    <FormInput type="date" value={formData.dateOfJoining} onChange={(e) => handleChange('dateOfJoining', e.target.value)} />
                                </FormField>
                                <FormField label="Work Location:">
                                    <FormInput value={formData.workLocation} onChange={(e) => handleChange('workLocation', e.target.value)} />
                                </FormField>
                            </div>
                        </div>

                        {/* 2. PRIMARY EMERGENCY CONTACT */}
                        <div className="space-y-4">
                            <SectionHeader id={2} title="Primary Emergency Contact" subText="(This person will be contacted first in case of emergency.)" />
                            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                                <FormField label="1. Full Name:">
                                    <FormInput value={formData.primaryName} onChange={(e) => handleChange('primaryName', e.target.value)} />
                                </FormField>
                                <FormField label="Relationship to Employee:">
                                    <FormInput value={formData.primaryRelation} onChange={(e) => handleChange('primaryRelation', e.target.value)} />
                                </FormField>
                                <FormField label="2. Mobile No.:">
                                    <FormInput value={formData.primaryMobile} onChange={(e) => handleChange('primaryMobile', e.target.value)} />
                                </FormField>
                                <FormField label="Alternate Number:">
                                    <FormInput value={formData.primaryAlternateNo} onChange={(e) => handleChange('primaryAlternateNo', e.target.value)} />
                                </FormField>
                                <FormField label="3. Full Address:" className="md:col-span-1">
                                    <FormInput value={formData.primaryAddress} onChange={(e) => handleChange('primaryAddress', e.target.value)} />
                                </FormField>
                            </div>
                        </div>

                        {/* 3. SECONDARY EMERGENCY CONTACT */}
                        <div className="space-y-4">
                            <SectionHeader id={3} title="Secondary Emergency Contact" subText="(Optional but Recommended)" />
                            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                                <FormField label="1. Full Name:">
                                    <FormInput value={formData.secondaryName} onChange={(e) => handleChange('secondaryName', e.target.value)} />
                                </FormField>
                                <FormField label="Relationship to Employee:">
                                    <FormInput value={formData.secondaryRelation} onChange={(e) => handleChange('secondaryRelation', e.target.value)} />
                                </FormField>
                                <FormField label="2. Mobile No.:">
                                    <FormInput value={formData.secondaryMobile} onChange={(e) => handleChange('secondaryMobile', e.target.value)} />
                                </FormField>
                                <FormField label="Alternate Number:">
                                    <FormInput value={formData.secondaryAlternateNo} onChange={(e) => handleChange('secondaryAlternateNo', e.target.value)} />
                                </FormField>
                                <FormField label="3. Full Address:" className="md:col-span-1">
                                    <FormInput value={formData.secondaryAddress} onChange={(e) => handleChange('secondaryAddress', e.target.value)} />
                                </FormField>
                            </div>
                        </div>

                        {/* 4. MEDICAL INFORMATION */}
                        <div className="space-y-4">
                            <SectionHeader id={4} title="Medical Information (Optional)" subText="(Shared only to help the company respond properly in an emergency.)" />
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <FormField label="1. Blood Group:">
                                    <FormSelect
                                        options={[
                                            { value: 'A+', label: 'A+' }, { value: 'A-', label: 'A-' },
                                            { value: 'B+', label: 'B+' }, { value: 'B-', label: 'B-' },
                                            { value: 'AB+', label: 'AB+' }, { value: 'AB-', label: 'AB-' },
                                            { value: 'O+', label: 'O+' }, { value: 'O-', label: 'O-' }
                                        ]}
                                        value={formData.bloodGroup}
                                        onChange={(e) => handleChange('bloodGroup', e.target.value)}
                                    />
                                </FormField>
                                <FormField label="Known Medical Conditions:">
                                    <FormInput value={formData.knownMedicalConditions} onChange={(e) => handleChange('knownMedicalConditions', e.target.value)} placeholder="No or Specify" />
                                </FormField>
                                <FormField label="2. Allergies (if any):">
                                    <FormInput value={formData.allergies} onChange={(e) => handleChange('allergies', e.target.value)} placeholder="No or Specify" />
                                </FormField>
                                <FormField label="Regular Medication (if any):">
                                    <FormInput value={formData.regularMedication} onChange={(e) => handleChange('regularMedication', e.target.value)} placeholder="No or Specify" />
                                </FormField>
                            </div>
                        </div>

                        {/* 5. DOCUMENTS SUBMITTED */}
                        <div className="space-y-4">
                            <SectionHeader id={5} title="Documents Submitted" />
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-0">
                                <FormCheckbox
                                    label="Aadhaar of Nominee(s)"
                                    checked={formData.docs.aadhaarNominee}
                                    onChange={(e) => handleDocChange('aadhaarNominee', e.target.checked)}
                                />
                                <FormCheckbox
                                    label="Aadhaar of Guardian"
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

                        {/* 6. EMPLOYEE DECLARATION */}
                        <div className="space-y-4 pt-4">
                            <SectionHeader id={5} title="Employee Declaration" />
                            <div className="bg-slate-50/50 p-4 rounded border border-slate-100 space-y-4">
                                <ul className="list-disc pl-5 text-[12px] text-slate-600 italic leading-relaxed space-y-1">
                                    <li>I hereby declare that the above details are true and correct to the best of my knowledge.</li>
                                    <li>I will immediately inform HR if any emergency contact details change.</li>
                                </ul>
                                <div className="grid grid-cols-2 gap-8 pt-4">
                                    <div className="pt-5 border-b border-slate-300 text-center">
                                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Employee Signature</span>
                                    </div>
                                    <FormField label="Date:">
                                        <FormInput type="date" value={formData.employeeSignatureDate} onChange={(e) => handleChange('employeeSignatureDate', e.target.value)} />
                                    </FormField>
                                </div>
                            </div>
                        </div>

                        {/* 7. HR VERIFICATION SECTION */}
                        <div className="space-y-4 pt-4 border-t border-slate-100">
                            <SectionHeader id={7} title="HR Verification Section" />
                            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                                <FormField label="Verified By:">
                                    <FormInput value={formData.verifiedBy} onChange={(e) => handleChange('verifiedBy', e.target.value)} />
                                </FormField>
                                <div className="pt-6 border-b border-slate-300 text-center">
                                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">HR Signature</span>
                                </div>
                                <FormField label="Verification Date:">
                                    <FormInput type="date" value={formData.verificationDate} onChange={(e) => handleChange('verificationDate', e.target.value)} />
                                </FormField>
                                <FormField label="Remarks (If Any):" className="md:col-span-2">
                                    <FormInput value={formData.hrRemarks} onChange={(e) => handleChange('hrRemarks', e.target.value)} />
                                </FormField>
                            </div>

                            {/* FORM FOOTER */}
                            <div className="flex flex-col sm:flex-row justify-end items-center gap-2 pt-6">
                                <button
                                    type="button"
                                    onClick={() => setFormData({
                                        ...formData, // Keep structure
                                        _id: undefined, // Clear ID
                                        employeeName: '', empCode: '', designation: '', department: '', dateOfJoining: '', workLocation: 'Mohan Nagar, Ghaziabad',
                                        primaryName: '', primaryRelation: '', primaryMobile: '', primaryAlternateNo: '', primaryAddress: '',
                                        secondaryName: '', secondaryRelation: '', secondaryMobile: '', secondaryAlternateNo: '', secondaryAddress: '',
                                        bloodGroup: '', knownMedicalConditions: 'No', allergies: 'No', regularMedication: 'No',
                                        docs: { aadhaarNominee: false, aadhaarGuardian: false, aadhaarEmployee: false, other: false }, otherDocText: '',
                                        employeeSignatureDate: '', verifiedBy: '', verificationDate: '', hrRemarks: ''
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
                                    SAVE DETAILS
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="section-card no-print animate-in fade-in duration-500 shadow-sm border-slate-200">
                    <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                        <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                            <HeartPulse className="h-4 w-4 text-[#0d3c68]" />
                            Emergency Contact Records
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
                            Total: {records.length} {records.length === 1 ? 'Employee' : 'Employees'}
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
                                { key: 'primaryName', label: 'Emergency Contact', width: '200px' },
                                { key: 'primaryMobile', label: 'Contact No.', width: '150px' },
                                { key: 'empCode', label: 'EMP Code', width: '100px' },
                                { key: 'bloodGroup', label: 'Blood Group', width: '100px', align: 'center' },
                                {
                                    key: 'status',
                                    label: 'Status',
                                    width: '130px',
                                    align: 'center',
                                    render: (val: any, row: any) => (
                                        <div className="relative inline-block">
                                            <select
                                                value={val || 'Active'}
                                                className={cn(
                                                    "appearance-none cursor-pointer pl-2 pr-7 py-1 rounded-[2px] text-[10px] font-bold uppercase tracking-wider transition-all border outline-none",
                                                    val === 'Active'
                                                        ? "bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
                                                        : "bg-red-50 text-red-700 border-red-200 hover:bg-red-100"
                                                )}
                                                onChange={(e) => handleStatusChange(row._id, e.target.value)}
                                            >
                                                <option value="Active">Active</option>
                                                <option value="Inactive">Inactive</option>
                                            </select>
                                            <ChevronDown
                                                size={10}
                                                className={cn(
                                                    "absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none",
                                                    val === 'Active' ? "text-green-700" : "text-red-700"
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
                            onEdit={(row) => {
                                setFormData({
                                    ...row,
                                    docs: row.docs || {
                                        aadhaarNominee: false,
                                        aadhaarGuardian: false,
                                        aadhaarEmployee: false,
                                        other: false
                                    }
                                });
                                setShowForm(true);
                            }}
                            onDelete={() => { }}
                            onView={(row) => navigate(`/hiring/step-12/view/${row._id}`)}
                        />
                    </div>
                </div>
            )}

            {/* PRINT ONLY STYLING */}
            <style>{`
                @media print {
                    .section-card { box-shadow: none !important; border: 1px solid #e2e8f0 !important; }
                    .bg-[#0d3c68] { background-color: #0d3c68 !important; -webkit-print-color-adjust: exact; }
                    .text-white { color: white !important; }
                    .border-slate-200 { border-color: #e2e8f0 !important; }
                    .bg-slate-50 { background-color: #f8fafc !important; }
                    .btn, .no-print { display: none !important; }
                }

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
    );
}

export default Step12EmergencyContact;
