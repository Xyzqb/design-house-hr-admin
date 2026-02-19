import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Landmark, Save, RotateCcw, Search, Plus, ChevronDown, FileText, CreditCard, Building2, Wallet, FileCheck, Edit2, Trash2, Eye
} from 'lucide-react';
import { FormField, FormInput, FormSelect, FormRadioGroup, FormTextarea, FormCheckbox } from '@/components/common/FormComponents';
import { PageHeader } from '@/components/common/PageHeader';
import { PrintButton } from '@/components/common/PrintButton';
import { PrintHeader } from '@/components/common/PrintHeader';
import { DataTable, StatusBadge } from '@/components/common/DataTable';
import { DEPARTMENTS } from '@/utils/constants';
import { showSuccessAlert, showErrorAlert, showDeleteConfirmation } from '@/utils/alerts';
import { cn } from '@/lib/utils';
import { bankDetailsApi } from '@/lib/api';

export function Step11BankDetails() {
    const navigate = useNavigate();
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [forms, setForms] = useState<any[]>([]);
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState<string | null>(null);

    const [formData, setFormData] = useState({
        // 1. Employee Details
        employeeName: '',
        empCode: '',
        designation: '',
        department: '',
        dateOfJoining: '',
        workLocation: 'Mohan Nagar, Ghaziabad',

        // 2. Bank Account Details
        accountHolderName: '',
        bankName: '',
        branchName: '',
        accountNumber: '',
        ifscCode: '',
        accountType: 'Savings',

        // 3. Payment Preferences
        paymentMode: {
            neft: false,
            imps: false,
            upi: false,
        },
        receivePayslipOnEmail: 'Yes',
        payslipEmailId: '',

        // 4. Statutory Details
        panNumber: '',
        aadhaarNumber: '',
        pfApplicable: '',
        esiApplicable: '',

        // 5. Document Submission
        docs: {
            cancelledCheque: false,
            aadhaarCard: false,
            panCard: false,
        },

        // 6. Employee Declaration
        employeeSignatureDate: '',

        // 7. HR Verification Section
        verifiedBy: '',
        verificationDate: '',
        hrRemarks: '',
    });

    useEffect(() => {
        fetchForms();
    }, []);

    const fetchForms = async () => {
        try {
            setLoading(true);
            const data = await bankDetailsApi.getAll();
            setForms(data);
        } catch (error) {
            showErrorAlert('Error', 'Failed to fetch bank details records');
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

    const handlePaymentModeChange = (field: string, value: boolean) => {
        setFormData(prev => ({
            ...prev,
            paymentMode: { ...prev.paymentMode, [field]: value }
        }));
    };

    const resetForm = () => {
        setFormData({
            employeeName: '', empCode: '', designation: '', department: '', dateOfJoining: '', workLocation: 'Mohan Nagar, Ghaziabad',
            accountHolderName: '', bankName: '', branchName: '', accountNumber: '', ifscCode: '', accountType: 'Savings',
            paymentMode: { neft: false, imps: false, upi: false }, receivePayslipOnEmail: 'Yes', payslipEmailId: '',
            panNumber: '', aadhaarNumber: '', pfApplicable: '', esiApplicable: '',
            docs: { cancelledCheque: false, aadhaarCard: false, panCard: false },
            employeeSignatureDate: '', verifiedBy: '', verificationDate: '', hrRemarks: ''
        });
        setIsEditing(false);
        setEditId(null);
    };

    const handleSave = async () => {
        try {
            // Basic validation
            if (!formData.employeeName || !formData.accountNumber) {
                showErrorAlert('Error', 'Please fill in at least Employee Name and Account Number');
                return;
            }

            if (isEditing && editId) {
                await bankDetailsApi.update(editId, formData);
                showSuccessAlert('Updated', 'Bank details updated successfully');
            } else {
                await bankDetailsApi.create(formData);
                showSuccessAlert('Saved', 'Bank details saved successfully');
            }
            fetchForms();
            setShowForm(false);
            resetForm();
        } catch (error: any) {
            showErrorAlert('Error', error.message || 'Failed to save bank details');
        }
    };

    const handleEdit = (row: any) => {
        setFormData({
            ...row,
            docs: row.docs || { cancelledCheque: false, aadhaarCard: false, panCard: false },
            paymentMode: row.paymentMode || { neft: false, imps: false, upi: false },
            dateOfJoining: row.dateOfJoining ? new Date(row.dateOfJoining).toISOString().split('T')[0] : '',
            employeeSignatureDate: row.employeeSignatureDate ? new Date(row.employeeSignatureDate).toISOString().split('T')[0] : '',
            verificationDate: row.verificationDate ? new Date(row.verificationDate).toISOString().split('T')[0] : '',
        });
        setEditId(row._id);
        setIsEditing(true);
        setShowForm(true);
    };

    const handleDelete = async (id: string) => {
        const confirmed = await showDeleteConfirmation();
        if (confirmed) {
            try {
                await bankDetailsApi.delete(id);
                showSuccessAlert('Deleted', 'Record deleted successfully');
                fetchForms();
            } catch (error) {
                showErrorAlert('Error', 'Failed to delete record');
            }
        }
    };

    const SectionHeader = ({ id, title, subText }: { id: number, title: string, subText?: string }) => (
        <div className="flex items-center justify-between border-b border-slate-100 pb-1 mb-4 no-print">
            <h3 className="text-xs font-bold text-slate-900 flex items-center gap-2 uppercase tracking-wide">
                <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">{id}</span>
                {title}
            </h3>
            {subText && <span className="text-[10px] text-slate-500 font-medium italic">{subText}</span>}
        </div>
    );

    const PrintSectionHeader = ({ id, title, subText }: { id: number, title: string, subText?: string }) => (
        <div className="hidden print:flex items-center justify-between border-b-2 border-slate-200 pb-1 mb-4 mt-6">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 uppercase tracking-wide">
                <span className="bg-slate-900 text-white w-5 h-5 flex items-center justify-center text-[11px] rounded-full">{id}</span>
                {title}
            </h3>
            {subText && <span className="text-[10px] text-slate-500 font-medium italic">{subText}</span>}
        </div>
    );


    const deptOptions = DEPARTMENTS.map(dept => ({ value: dept, label: dept }));

    return (
        <div className="page-container bg-slate-50/50 min-h-screen pb-10">
            <PageHeader
                title="BANK & PAYROLL FORM"
                rightElement={
                    <div className="flex items-center gap-2 no-print">
                        {!showForm && (
                            <button
                                onClick={() => { resetForm(); setShowForm(true); }}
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
                title="Bank & Payroll Information Form"
                subtitle="(To be filled by the employee at the time of joining)"
            />

            {showForm ? (
                <div className="section-card shadow-sm border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between no-print">
                        <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                            <Landmark className="h-4 w-4 text-[#0d3c68]" />
                            {isEditing ? 'Edit Bank Details' : 'New Bank Details Entry'}
                        </h2>
                        <button
                            onClick={() => setShowForm(false)}
                            className="text-[11px] font-bold text-red-500 hover:text-red-700 uppercase tracking-tight"
                        >
                            Cancel
                        </button>
                    </div>

                    <div className="p-4 space-y-2">
                        {/* 1. EMPLOYEE DETAILS */}
                        <div className="space-y-4">
                            <SectionHeader id={1} title="Employee Details" />
                            <PrintSectionHeader id={1} title="Employee Details" />
                            <div className="grid grid-cols-1 md:grid-cols-4 print:grid-cols-2 gap-4">
                                <FormField label="1. Employee Name:">
                                    <FormInput value={formData.employeeName} onChange={(e) => handleChange('employeeName', e.target.value)} />
                                </FormField>
                                <FormField label="2. Employee Code (HR):">
                                    <FormInput value={formData.empCode} onChange={(e) => handleChange('empCode', e.target.value)} />
                                </FormField>
                                <FormField label="3. Designation:">
                                    <FormInput value={formData.designation} onChange={(e) => handleChange('designation', e.target.value)} />
                                </FormField>
                                <FormField label="4. Department:">
                                    <FormSelect options={deptOptions} value={formData.department} onChange={(e) => handleChange('department', e.target.value)} />
                                </FormField>
                                <FormField label="5. Date of Joining:">
                                    <FormInput type="date" value={formData.dateOfJoining} onChange={(e) => handleChange('dateOfJoining', e.target.value)} />
                                </FormField>
                                <FormField label="6. Work Location:">
                                    <FormInput value={formData.workLocation} onChange={(e) => handleChange('workLocation', e.target.value)} />
                                </FormField>
                            </div>
                        </div>

                        {/* 2. BANK ACCOUNT DETAILS */}
                        <div className="space-y-4">
                            <SectionHeader id={2} title="Bank Account Details (For Salary Credit)" />
                            <PrintSectionHeader id={2} title="Bank Account Details (For Salary Credit)" />
                            <div className="grid grid-cols-1 md:grid-cols-3 print:grid-cols-2 gap-4">
                                <FormField label="1. Acc. Holder Name:">
                                    <FormInput value={formData.accountHolderName} onChange={(e) => handleChange('accountHolderName', e.target.value)} />
                                </FormField>
                                <FormField label="2. Bank Name:">
                                    <FormInput value={formData.bankName} onChange={(e) => handleChange('bankName', e.target.value)} />
                                </FormField>
                                <FormField label="3. Branch Name:">
                                    <FormInput value={formData.branchName} onChange={(e) => handleChange('branchName', e.target.value)} />
                                </FormField>
                                <FormField label="4. Account No.:">
                                    <FormInput value={formData.accountNumber} onChange={(e) => handleChange('accountNumber', e.target.value)} />
                                </FormField>
                                <FormField label="5. IFSC Code:">
                                    <FormInput value={formData.ifscCode} onChange={(e) => handleChange('ifscCode', e.target.value)} />
                                </FormField>
                                <FormField label="6. Account Type:">
                                    <div className="flex items-center gap-6 h-7 px-2 border border-slate-200 rounded-[2px]">
                                        <label className="flex items-center gap-2 text-sm cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={formData.accountType === 'Savings'}
                                                onChange={() => handleChange('accountType', 'Savings')}
                                                className="w-4 h-4 rounded-sm border-slate-300 text-[#0d3c68] focus:ring-[#0d3c68]"
                                            />
                                            Savings
                                        </label>
                                        <label className="flex items-center gap-2 text-sm cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={formData.accountType === 'Current'}
                                                onChange={() => handleChange('accountType', 'Current')}
                                                className="w-4 h-4 rounded-sm border-slate-300 text-[#0d3c68] focus:ring-[#0d3c68]"
                                            />
                                            Current
                                        </label>
                                    </div>
                                </FormField>
                            </div>
                        </div>

                        {/* 3. PAYMENT PREFERENCES */}
                        <div className="space-y-4">
                            <SectionHeader id={3} title="Payment Preferences" />
                            <PrintSectionHeader id={3} title="Payment Preferences" />
                            <div className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-1 gap-2">
                                    <label className="text-[11px] font-bold text-black uppercase mb-1">1. Mode of Salary Transfer:</label>
                                    <div className="flex flex-wrap items-center gap-8 border border-slate-200 p-2 rounded-[2px]">
                                        <FormCheckbox
                                            label="Bank Transfer (NEFT/RTGS)"
                                            checked={formData.paymentMode?.neft}
                                            onChange={(e) => handlePaymentModeChange('neft', e.target.checked)}
                                        />
                                        <FormCheckbox
                                            label="IMPS"
                                            checked={formData.paymentMode?.imps}
                                            onChange={(e) => handlePaymentModeChange('imps', e.target.checked)}
                                        />
                                        <FormCheckbox
                                            label="UPI-Linked Bank Account"
                                            checked={formData.paymentMode?.upi}
                                            onChange={(e) => handlePaymentModeChange('upi', e.target.checked)}
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <FormField label="2. Do you want to receive payslips on your email?">
                                        <FormRadioGroup
                                            name="payslipEmail"
                                            options={[
                                                { value: 'Yes', label: 'Yes' },
                                                { value: 'No', label: 'No' },
                                            ]}
                                            value={formData.receivePayslipOnEmail}
                                            onChange={(val) => handleChange('receivePayslipOnEmail', val)}
                                            className="h-9"
                                        />
                                    </FormField>
                                    <FormField label="3. Email ID for Payslip:">
                                        <FormInput value={formData.payslipEmailId} onChange={(e) => handleChange('payslipEmailId', e.target.value)} />
                                    </FormField>
                                </div>
                            </div>
                        </div>

                        {/* 4. STATUTORY DETAILS */}
                        <div className="space-y-4">
                            <SectionHeader id={4} title="Statutory Details" />
                            <PrintSectionHeader id={4} title="Statutory Details" />
                            <div className="grid grid-cols-1 md:grid-cols-4 print:grid-cols-2 gap-6">
                                <FormField label="1. PAN Number:">
                                    <FormInput value={formData.panNumber} onChange={(e) => handleChange('panNumber', e.target.value)} />
                                </FormField>
                                <FormField label="2. Aadhaar Card No.:">
                                    <FormInput value={formData.aadhaarNumber} onChange={(e) => handleChange('aadhaarNumber', e.target.value)} />
                                </FormField>
                                <FormField label="3. PF Applicable:">
                                    <FormRadioGroup
                                        name="pfApplicable"
                                        options={[
                                            { value: 'Yes', label: 'Yes' },
                                            { value: 'No', label: 'No' },
                                        ]}
                                        value={formData.pfApplicable}
                                        onChange={(val) => handleChange('pfApplicable', val)}
                                        className="h-9"
                                    />
                                </FormField>
                                <FormField label="4. ESI Applicable:">
                                    <FormRadioGroup
                                        name="esiApplicable"
                                        options={[
                                            { value: 'Yes', label: 'Yes' },
                                            { value: 'No', label: 'No' },
                                        ]}
                                        value={formData.esiApplicable}
                                        onChange={(val) => handleChange('esiApplicable', val)}
                                        className="h-9"
                                    />
                                </FormField>
                            </div>
                        </div>

                        {/* 5. DOCUMENT SUBMISSION */}
                        <div className="space-y-4">
                            <SectionHeader id={5} title="Document Submission (Payroll Verification)" subText="(Attach photocopies)" />
                            <PrintSectionHeader id={5} title="Document Submission (Payroll Verification)" subText="(Attach photocopies)" />
                            <div className="flex flex-wrap items-center gap-8 py-2 border border-slate-200 p-2 rounded-[2px]">
                                <FormCheckbox
                                    label="Cancelled Cheque"
                                    checked={formData.docs?.cancelledCheque}
                                    onChange={(e) => handleDocChange('cancelledCheque', e.target.checked)}
                                />
                                <FormCheckbox
                                    label="Aadhaar Card"
                                    checked={formData.docs?.aadhaarCard}
                                    onChange={(e) => handleDocChange('aadhaarCard', e.target.checked)}
                                />
                                <FormCheckbox
                                    label="PAN Card"
                                    checked={formData.docs?.panCard}
                                    onChange={(e) => handleDocChange('panCard', e.target.checked)}
                                />
                            </div>
                        </div>

                        <div className="print:break-before-page"></div>

                        {/* 6. EMPLOYEE DECLARATION */}
                        <div className="space-y-4 pt-4">
                            <SectionHeader id={6} title="Employee Declaration" />
                            <PrintSectionHeader id={6} title="Employee Declaration" />
                            <div className="bg-slate-50/50 p-4 rounded border border-slate-100 space-y-4 print:border-slate-300">
                                <p className="text-[12px] text-slate-600 italic leading-relaxed text-justify">
                                    I <span className="font-bold underline px-2">{formData.employeeName || '__________________'}</span> hereby declare that the above bank and payroll details provided by me are accurate and up to date. I authorize <strong className="text-[#0d3c68]">Namo Gange Wellness Pvt. Ltd.</strong> to credit my monthly salary into the bank account mentioned above.
                                </p>
                                <p className="text-[12px] text-slate-600 italic leading-relaxed text-justify mt-2">
                                    I understand that if the information provided is incorrect, the Company shall not be responsible for failed or delayed salary transfers. I shall notify HR immediately in case of any change in my bank details.
                                </p>
                                <div className="grid grid-cols-2 gap-8 pt-4">
                                    <div className="pt-8 border-b border-slate-300 text-center">
                                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Employee Signature</span>
                                    </div>
                                    <FormField label="Date:">
                                        <FormInput type="date" value={formData.employeeSignatureDate} onChange={(e) => handleChange('employeeSignatureDate', e.target.value)} />
                                    </FormField>
                                </div>
                            </div>
                        </div>

                        {/* 7. HR VERIFICATION SECTION */}
                        <div className="space-y-4 pt-4 border-t border-slate-100 mt-4 print:border-t-2 print:border-slate-300">
                            <SectionHeader id={7} title="HR Verification Section" />
                            <PrintSectionHeader id={7} title="HR Verification Section" />
                            <div className="grid grid-cols-1 md:grid-cols-4 print:grid-cols-2 gap-4">
                                <FormField label="Verified By:">
                                    <FormInput value={formData.verifiedBy} onChange={(e) => handleChange('verifiedBy', e.target.value)} />
                                </FormField>
                                <div className="pt-6 border-b border-slate-300 text-center">
                                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">HR Signature</span>
                                </div>
                                <FormField label="Verification Date:">
                                    <FormInput type="date" value={formData.verificationDate} onChange={(e) => handleChange('verificationDate', e.target.value)} />
                                </FormField>
                                <FormField label="Remarks (If Any):" className="md:col-span-1">
                                    <FormInput value={formData.hrRemarks} onChange={(e) => handleChange('hrRemarks', e.target.value)} />
                                </FormField>
                            </div>

                            {/* FORM FOOTER */}
                            <div className="flex flex-col sm:flex-row justify-end items-center gap-2 pt-6 no-print">
                                <button
                                    type="button"
                                    onClick={resetForm}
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
                            <Building2 className="h-4 w-4 text-[#0d3c68]" />
                            Bank Details Records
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
                            Total: {forms.length} Employees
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
                                { key: 'employeeName', label: 'Employee Name', width: '180px' },
                                { key: 'empCode', label: 'Employee Code', width: '120px' },
                                { key: 'designation', label: 'Position', width: '150px' },
                                {
                                    key: 'bankName',
                                    label: 'Bank Name',
                                    width: '150px'
                                },
                                {
                                    key: 'accountNumber',
                                    label: 'Account No.',
                                    width: '140px'
                                },
                                {
                                    key: 'approvalStatus',
                                    label: 'Verification',
                                    width: '130px',
                                    align: 'center',
                                    render: (val: any, row: any) => (
                                        <div className="relative inline-block">
                                            <select
                                                defaultValue={val || 'Pending'}
                                                className={cn(
                                                    "appearance-none cursor-pointer pl-2 pr-7 py-1 rounded-[2px] text-[10px] font-bold uppercase tracking-wider transition-all border outline-none",
                                                    val === 'Verified'
                                                        ? "bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
                                                        : "bg-yellow-50 text-yellow-700 border-yellow-200 hover:bg-yellow-101"
                                                )}
                                                onChange={async (e) => {
                                                    const newVal = e.target.value;
                                                    try {
                                                        await bankDetailsApi.update(row._id, { approvalStatus: newVal });
                                                        showSuccessAlert('Success', `Verification status updated to ${newVal}`);
                                                        fetchForms();
                                                    } catch (error) {
                                                        showErrorAlert('Error', 'Failed to update verification status');
                                                    }
                                                }}
                                            >
                                                <option value="Verified">Verified</option>
                                                <option value="Pending">Pending</option>
                                            </select>
                                            <ChevronDown
                                                size={10}
                                                className={cn(
                                                    "absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none",
                                                    val === 'Verified' ? "text-green-700" : "text-yellow-700"
                                                )}
                                            />
                                        </div>
                                    ),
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
                                                onChange={async (e) => {
                                                    const newVal = e.target.value;
                                                    try {
                                                        await bankDetailsApi.update(row._id, { status: newVal });
                                                        showSuccessAlert('Success', `Status updated to ${newVal}`);
                                                        fetchForms();
                                                    } catch (error) {
                                                        showErrorAlert('Error', 'Failed to update status');
                                                    }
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
                            data={forms}
                            onEdit={handleEdit}
                            onDelete={(row) => handleDelete(row._id)}
                            onView={(row) => navigate(`/hiring/step-11/view/${row._id}`)}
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
                    
                    /* Custom Print Layout */
                    .print\\:grid-cols-2 { display: grid; grid-template-columns: repeat(2, 1fr) !important; gap: 1rem; }
                    .print\\:flex { display: flex !important; }
                }
            `}</style>
        </div>
    );
}

export default Step11BankDetails;
