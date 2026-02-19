import { useState, useEffect } from 'react';
import { Calculator, Save, RotateCcw, Plus, Search, FileText, ChevronDown, Download, Building, User } from 'lucide-react';
import { FormField, FormInput, FormSelect } from '@/components/common/FormComponents';
import { PageHeader } from '@/components/common/PageHeader';
import { PrintButton } from '@/components/common/PrintButton';
import { PrintHeader } from '@/components/common/PrintHeader';
import { DataTable } from '@/components/common/DataTable';
import { DEPARTMENTS } from '@/utils/constants';
import { showSuccessAlert } from '@/utils/alerts';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';

export function Step4CTCBreakup() {
    const [showForm, setShowForm] = useState(false);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        candidateName: '',
        position: '',
        department: '',
        effectiveDate: '',
        monthlyGross: '28000',
        // Deductions (Calculated)
        employeePF: 0,
        employeeESI: 0,
        // Contributions (Calculated)
        employerPF: 0,
        employerESI: 0,
    });

    // Calculation Logic
    const gross = parseFloat(formData.monthlyGross) || 0;
    const basic = gross * 0.5;
    const hra = gross * 0.3;
    const otherAllowance = gross * 0.2;

    // statutory norms (simplified for demo based on images)
    const employeePF = basic > 15000 ? 1800 : basic * 0.12;
    const employeeESI = gross <= 21000 ? gross * 0.0075 : 0;

    const employerPF = basic > 15000 ? 1800 : basic * 0.12;
    const employerESI = gross <= 21000 ? gross * 0.0325 : 0;

    const netTakeHome = gross - (employeePF + employeeESI);
    const annualCTC = gross * 12;

    const handleChange = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleReset = () => {
        setFormData({
            candidateName: '',
            position: '',
            department: '',
            effectiveDate: '',
            monthlyGross: '28000',
            employeePF: 0,
            employeeESI: 0,
            employerPF: 0,
            employerESI: 0,
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        showSuccessAlert('CTC Calculation Saved', 'Staff CTC breakup has been saved successfully.');
        setShowForm(false);
    };

    const deptOptions = DEPARTMENTS.map(dept => ({ value: dept, label: dept }));

    return (
        <div className="page-container bg-slate-50/50 min-h-full pb-10">
            <PageHeader
                title="CTC BREAKUP / SALARY STRUCTURE"
                rightElement={
                    <div className="flex items-center gap-2">
                        {!showForm && (
                            <button
                                onClick={() => setShowForm(true)}
                                className="btn btn-sm bg-green-700 text-white hover:bg-green-800 rounded-[2px] font-bold h-8 px-4 flex items-center gap-2"
                            >
                                <Plus className="h-4 w-4" />
                                <span>NEW CTC BREAKUP</span>
                            </button>
                        )}
                        <PrintButton />
                    </div>
                }
            />

            <PrintHeader title="Step 4 - CTC Breakup" subtitle="Salary Structure Confirmation" />

            {/* PRINT ONLY SECTION */}
            <div className="hidden print:block font-serif text-black bg-white min-h-screen">

                <div className="flex justify-between mb-8">
                    <div className="font-bold">To,</div>
                    <div className="font-bold">Date: ____________________</div>
                </div>

                <div className="mb-6">
                    <div className="font-bold mb-4 underline decoration-slate-900 underline-offset-4">Subject: Salary Structure Confirmation</div>
                    <p className="mb-4 text-justify leading-relaxed">Dear <span className="font-bold">{formData.candidateName || '____________________'}</span>,</p>
                    <p className="mb-4 text-justify leading-relaxed">
                        We are pleased to share your detailed <strong>Salary Structure / CTC Breakup</strong> for the position of <span className="font-bold">{formData.position || '____________________'}</span> at <strong>Design House India Pvt. Ltd.</strong>, effective from <span className="font-bold">{formData.effectiveDate || '____________________'}</span>.
                    </p>
                    <p className="mb-6">
                        Your total monthly <strong>Cost-to-Company (CTC)</strong> is <strong>₹{gross.toLocaleString('en-IN')}</strong> and the breakup as per company salary policy and statutory norms is given below:
                    </p>
                </div>

                <div className="mb-8 overflow-hidden">
                    <h2 className="text-sm font-bold bg-slate-100 p-2 border-t border-b border-slate-400 mb-4 uppercase tracking-wider">CTC BREAKUP (MONTHLY)</h2>
                    <div className="grid grid-cols-2 gap-x-12 px-2">
                        {/* Earnings */}
                        <div className="space-y-2">
                            <div className="flex justify-between font-bold border-b border-slate-200 pb-1 mb-2">
                                <span>Earnings</span>
                                <span>(Gross Salary: ₹{gross.toLocaleString('en-IN')})</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span>Basic (50%):</span>
                                <span className="font-mono">₹{basic.toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span>HRA (30%):</span>
                                <span className="font-mono">₹{hra.toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span>Other Allowance (20%):</span>
                                <span className="font-mono">₹{otherAllowance.toLocaleString('en-IN')}</span>
                            </div>
                        </div>

                        {/* Deductions */}
                        <div className="space-y-2">
                            <div className="flex justify-between font-bold border-b border-slate-200 pb-1 mb-2">
                                <span>Statutory Deductions</span>
                                <span>(Employee)</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span>Employee PF (12%):</span>
                                <span className="font-mono">₹{employeePF.toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span>Employee ESI (0.75%):</span>
                                <span className="font-mono">₹{employeeESI.toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex justify-between font-bold pt-4 border-t border-slate-300">
                                <span>Net Take-Home Salary:</span>
                                <span className="bg-slate-100 px-2 tracking-wide font-mono">₹{netTakeHome.toLocaleString('en-IN')} / month</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mb-8">
                    <h2 className="text-sm font-bold bg-slate-100 p-2 border-t border-b border-slate-400 mb-4 uppercase tracking-wider">Employer Contributions (Included in CTC)</h2>
                    <div className="grid grid-cols-2 gap-x-12 px-2">
                        <div className="flex justify-between text-sm">
                            <span>Employer PF (12%):</span>
                            <span className="font-mono">₹{employerPF.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span>Employer ESI (3.25%):</span>
                            <span className="font-mono">₹{employerESI.toLocaleString('en-IN')}</span>
                        </div>
                    </div>
                </div>

                <div className="mb-12">
                    <div className="bg-slate-50 p-4 border border-slate-300 rounded shadow-inner">
                        <h2 className="text-base font-bold underline mb-2 tracking-tight uppercase">Annual CTC</h2>
                        <p className="text-xl font-bold tracking-wider">
                            ₹{gross.toLocaleString('en-IN')} x 12 = ₹{annualCTC.toLocaleString('en-IN')} per annum
                        </p>
                    </div>
                </div>

                <div className="mb-16 pt-8 border-t border-slate-200">
                    <h2 className="text-sm font-bold underline mb-4 uppercase tracking-tight">Employee Acceptance</h2>
                    <p className="italic text-sm leading-relaxed mb-12">
                        I, <span className="font-bold underline px-4">{formData.candidateName || '____________________'}</span>, hereby confirm that I have read, understood, and accepted the above Salary Structure as part of my employment with <strong>Design House India Pvt. Ltd.</strong>
                    </p>
                    <div className="grid grid-cols-2 gap-24 pt-8">
                        <div className="border-t border-slate-900 pt-2 font-bold text-sm">Employee Signature: ____________________</div>
                        <div className="border-t border-slate-900 pt-2 font-bold text-sm text-right">Signature Date: ____________________</div>
                    </div>
                </div>

                <div className="pt-8 border-t-2 border-double border-slate-300">
                    <h2 className="text-xs font-bold text-slate-500 mb-8 uppercase tracking-widest">For Company Use Only</h2>
                    <div className="grid grid-cols-2 gap-24">
                        <div className="space-y-12">
                            <div className="border-t border-slate-900 pt-2">
                                <span className="font-bold block text-sm">HR Signature:</span>
                            </div>
                            <div className="border-t border-slate-900 pt-2">
                                <span className="font-bold block text-sm">Signatory Name:</span>
                            </div>
                        </div>
                        <div className="flex flex-col justify-between items-end">
                            <div className="border-t border-slate-900 pt-2 w-full text-right">
                                <span className="font-bold block text-sm">Signature Date:</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {showForm ? (
                <div className="section-card shadow-sm border-slate-200 overflow-hidden no-print">
                    <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                        <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                            <Calculator className="h-4 w-4 text-[#0d3c68]" />
                            Staff CTC Breakup Calculator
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
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <FormField label="Candidate Name:" required>
                                    <FormInput value={formData.candidateName} onChange={(e) => handleChange('candidateName', e.target.value)} required />
                                </FormField>
                                <FormField label="Position:" required>
                                    <FormInput value={formData.position} onChange={(e) => handleChange('position', e.target.value)} required />
                                </FormField>
                                <FormField label="Department:" required>
                                    <FormSelect options={deptOptions} value={formData.department} onChange={(e) => handleChange('department', e.target.value)} required />
                                </FormField>
                                <FormField label="Effective Date:" required>
                                    <FormInput type="date" value={formData.effectiveDate} onChange={(e) => handleChange('effectiveDate', e.target.value)} required />
                                </FormField>
                            </div>

                            <div className="bg-slate-50/50 p-4 rounded-lg border border-slate-200">
                                <div className="max-w-xs mb-6">
                                    <FormField label="Monthly Gross Salary (INR):" required>
                                        <FormInput
                                            type="number"
                                            value={formData.monthlyGross}
                                            onChange={(e) => handleChange('monthlyGross', e.target.value)}
                                            className="text-lg font-bold text-[#0d3c68] h-10"
                                            required
                                        />
                                    </FormField>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {/* Calculation Details */}
                                    <div className="space-y-4">
                                        <h3 className="text-xs font-bold text-slate-900 border-b border-slate-200 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                            <Building className="h-4 w-4 text-slate-500" />
                                            Earnings Breakup
                                        </h3>
                                        <div className="space-y-2">
                                            <div className="flex justify-between items-center bg-white p-2 border border-slate-100 rounded">
                                                <span className="text-xs font-medium text-slate-500">Basic Salary (50%)</span>
                                                <span className="text-sm font-bold text-slate-900">₹{basic.toLocaleString('en-IN')}</span>
                                            </div>
                                            <div className="flex justify-between items-center bg-white p-2 border border-slate-100 rounded">
                                                <span className="text-xs font-medium text-slate-500">HRA (30%)</span>
                                                <span className="text-sm font-bold text-slate-900">₹{hra.toLocaleString('en-IN')}</span>
                                            </div>
                                            <div className="flex justify-between items-center bg-white p-2 border border-slate-100 rounded">
                                                <span className="text-xs font-medium text-slate-500">Other Allowances (20%)</span>
                                                <span className="text-sm font-bold text-slate-900">₹{otherAllowance.toLocaleString('en-IN')}</span>
                                            </div>
                                        </div>

                                        <h3 className="text-xs font-bold text-slate-900 border-b border-slate-200 pb-1 flex items-center gap-2 uppercase tracking-wide pt-4">
                                            <User className="h-4 w-4 text-slate-500" />
                                            Employee Deductions
                                        </h3>
                                        <div className="space-y-2">
                                            <div className="flex justify-between items-center bg-white p-2 border border-slate-100 rounded">
                                                <span className="text-xs font-medium text-slate-500">Employee PF (12% of Basic)</span>
                                                <span className="text-sm font-bold text-red-600">(-) ₹{employeePF.toLocaleString('en-IN')}</span>
                                            </div>
                                            <div className="flex justify-between items-center bg-white p-2 border border-slate-100 rounded">
                                                <span className="text-xs font-medium text-slate-500">Employee ESI (0.75% of Gross)</span>
                                                <span className="text-sm font-bold text-red-600">(-) ₹{employeeESI.toLocaleString('en-IN')}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Summary Box */}
                                    <div className="bg-white p-6 border border-slate-200 rounded-xl shadow-sm space-y-6">
                                        <div>
                                            <div className="text-[10px] font-bold text-[#0d3c68] uppercase tracking-widest mb-1">Monthly Take Home</div>
                                            <div className="text-3xl font-black text-[#0d3c68]">
                                                ₹{netTakeHome.toLocaleString('en-IN')}
                                                <span className="text-sm font-medium text-slate-400 ml-2">/ month</span>
                                            </div>
                                        </div>

                                        <div className="pt-6 border-t border-slate-100">
                                            <div className="text-[10px] font-bold text-green-700 uppercase tracking-widest mb-1">Total Annual CTC</div>
                                            <div className="text-2xl font-black text-green-700">
                                                ₹{annualCTC.toLocaleString('en-IN')}
                                                <span className="text-xs font-medium text-slate-400 ml-2">per annum</span>
                                            </div>
                                        </div>

                                        <div className="pt-6 border-t border-slate-100 space-y-3">
                                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Included Employer Costs</div>
                                            <div className="flex justify-between text-xs">
                                                <span className="text-slate-500">Employer PF Contribution:</span>
                                                <span className="font-bold text-slate-700">₹{employerPF.toLocaleString('en-IN')}</span>
                                            </div>
                                            <div className="flex justify-between text-xs">
                                                <span className="text-slate-500">Employer ESI Contribution:</span>
                                                <span className="font-bold text-slate-700">₹{employerESI.toLocaleString('en-IN')}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row justify-end items-center gap-2 pt-4">
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="group flex items-center gap-2 px-6 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 transition-all rounded-[2px]"
                                >
                                    <RotateCcw className="h-3.5 w-3.5 transition-transform group-hover:-rotate-45" />
                                    RESET
                                </button>
                                <button
                                    type="submit"
                                    className="flex items-center gap-2 px-10 py-2 text-xs font-bold bg-[#0d3c68] text-white hover:bg-[#0a2e50] shadow-md hover:shadow-lg transition-all rounded-[2px] tracking-wide"
                                >
                                    <Save className="h-4 w-4" />
                                    SAVE CTC DETAILS
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            ) : (
                <div className="section-card no-print shadow-sm border-slate-200">
                    <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                        <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                            <Calculator className="h-4 w-4 text-[#0d3c68]" />
                            Staff CTC Records
                        </h2>
                    </div>

                    <div className="p-0 border-t-0">
                        <div className="toolbar px-5 py-3 bg-slate-50/30 flex items-center justify-between border-b border-slate-100">
                            <div className="search-input flex-1 max-w-sm">
                                <Search className="h-4 w-4 text-slate-400" />
                                <input
                                    type="text"
                                    className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-slate-400"
                                    placeholder="Search staff records..."
                                />
                            </div>
                            <div className="text-xs text-slate-500 font-medium">
                                Showing 1 record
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
                                { key: 'candidateName', label: 'Candidate Name', width: '200px' },
                                { key: 'position', label: 'Position', width: '150px' },
                                { key: 'department', label: 'Department', width: '130px' },
                                { key: 'monthlyGross', label: 'Monthly Gross', width: '130px' },
                                {
                                    key: 'status',
                                    label: 'Status',
                                    width: '100px',
                                    align: 'center',
                                    render: (val: any) => (
                                        <div className="relative inline-block">
                                            <select
                                                defaultValue={val}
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
                            data={[
                                { id: '1', candidateName: 'John Doe', department: 'Engineering', position: 'Senior Developer', monthlyGross: '₹28,000', status: 'active' },
                            ]}
                            onEdit={() => setShowForm(true)}
                            onDelete={() => { }}
                            onView={(row) => navigate('/ctc-breakup/print', { state: { record: row } })}
                            // onView={() => { }}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
