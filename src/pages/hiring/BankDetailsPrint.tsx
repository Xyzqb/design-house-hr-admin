import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Printer, ArrowLeft, Loader2 } from 'lucide-react';
import { bankDetailsApi } from '@/lib/api';
import { showErrorAlert } from '@/utils/alerts';
import { FormCheckbox } from '@/components/common/FormComponents';

export default function BankDetailsPrint() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) fetchDetail(id);
    }, [id]);

    const fetchDetail = async (recId: string) => {
        try {
            const res = await bankDetailsApi.getById(recId);
            setData(res);
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to load bank details');
        } finally {
            setLoading(false);
        }
    };

    const handlePrint = () => {
        window.print();
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen gap-4">
                <Loader2 className="h-8 w-8 animate-spin text-[#0d3c68]" />
                <p className="text-slate-500 font-medium">Loading bank details...</p>
            </div>
        );
    }

    if (!data) return <div className="p-10 text-center font-bold text-red-500">Data not found</div>;

    return (
        <div className="page-container bg-slate-50/50 min-h-screen print:bg-white print:py-0 print:px-0">
            {/* Screen Header - Hidden on print */}
            <div className="no-print border-b-2 border-[#0d3c68] pb-1 mb-2 pt-2">
                <h1 className="text-xl font-bold text-[#0d3c68] uppercase tracking-tight font-poppins">BANK & PAYROLL FORM</h1>
            </div>

            {/* Controls - Hidden on print */}
            <div className="flex items-center justify-between no-print mb-4">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-slate-600 hover:text-[#0d3c68] font-bold text-[10px] transition-colors"
                >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    BACK TO LIST
                </button>
                <button
                    onClick={handlePrint}
                    className="flex items-center gap-2 bg-[#0d3c68] text-white px-5 py-1.5 rounded-[2px] shadow-sm hover:bg-[#0a2e50] font-bold text-[10px] transition-all"
                >
                    <Printer className="h-3.5 w-3.5" />
                    PRINT FORM
                </button>
            </div>

            {/* Printable Sheet */}
            <div className="max-w-[900px] mx-auto bg-white shadow-lg print:shadow-none p-4 print:p-0 min-h-[1050px]">
                <div className="print:p-[5mm] print-content">
                    {/* Header Image */}
                    <div className="mb-4">
                        <img src="/header.jpg" alt="Company Header" className="w-full h-auto object-contain" />
                    </div>

                    {/* Title */}
                    <div className="border-b-2 border-slate-900 pb-1 mb-4 flex justify-between items-end">
                        <h1 className="text-[14px] font-bold text-[#0d3c68] tracking-wider uppercase">BANK & PAYROLL INFORMATION FORM</h1>
                        <span className="text-[10px] font-bold text-slate-600">(To be filled by the employee at the time of joining)</span>
                    </div>

                    {/* 1. EMPLOYEE DETAILS */}
                    <section className="mb-4">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">1. Employee Details</h3>
                        <div className="space-y-3 px-1">
                            <div className="grid grid-cols-2 gap-x-12 gap-y-4">
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">1. Employee Name:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.employeeName}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">Employee Code (HR):</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.empCode}</span>
                                </div>

                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">2. Designation:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.designation}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">Department:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.department}</span>
                                </div>

                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">3. Date of Joining:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">
                                        {data.dateOfJoining ? new Date(data.dateOfJoining).toLocaleDateString('en-GB') : ''}
                                    </span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">Work Location:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.workLocation}</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 2. BANK ACCOUNT DETAILS */}
                    <section className="mb-4">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">2. Bank Account Details (For Salary Credit)</h3>
                        <div className="space-y-3 px-1">
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap w-40">1. Acc. Holder Name:</span>
                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.accountHolderName}</span>
                            </div>

                            <div className="grid grid-cols-2 gap-x-12 gap-y-4">
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">2. Bank Name:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.bankName}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">Account No.:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.accountNumber}</span>
                                </div>

                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">3. Branch Name:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.branchName}</span>
                                </div>
                                <div className="flex items-center gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">Account Type:</span>
                                    <div className="flex gap-4">
                                        <div className="flex items-center gap-1.5">
                                            <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center ${data.accountType === 'Savings' ? 'bg-black' : ''}`}>
                                                {data.accountType === 'Savings' && <span className="text-[8px] text-white">✓</span>}
                                            </div>
                                            <span className="text-[11px] font-medium">Savings</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center ${data.accountType === 'Current' ? 'bg-black' : ''}`}>
                                                {data.accountType === 'Current' && <span className="text-[8px] text-white">✓</span>}
                                            </div>
                                            <span className="text-[11px] font-medium">Current</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-x-12">
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">4. IFSC Code:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.ifscCode}</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 3. PAYMENT PREFERENCES */}
                    <section className="mb-4">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">3. Payment Preferences</h3>
                        <div className="space-y-3 px-1">
                            <div className="flex items-center gap-4 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap w-40">1. Mode of Salary Transfer:</span>
                                <div className="flex gap-6">
                                    {['neft', 'imps', 'upi'].map((mode) => (
                                        <div key={mode} className="flex items-center gap-1.5">
                                            <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center ${data.paymentMode?.[mode] ? 'bg-black' : ''}`}>
                                                {data.paymentMode?.[mode] && <span className="text-[8px] text-white">✓</span>}
                                            </div>
                                            <span className="text-[11px] font-medium uppercase">{mode === 'upi' ? 'UPI-Linked Bank Account' : mode === 'neft' ? 'Bank Transfer (NEFT/RTGS)' : 'IMPS'}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-x-12">
                                <div className="flex items-center gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap">2. Receive payslips on email?</span>
                                    <div className="flex gap-4 ml-4">
                                        <div className="flex items-center gap-1.5">
                                            <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center ${data.receivePayslipOnEmail === 'Yes' ? 'bg-black' : ''}`}>
                                                {data.receivePayslipOnEmail === 'Yes' && <span className="text-[8px] text-white">✓</span>}
                                            </div>
                                            <span className="text-[11px] font-medium">Yes</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center ${data.receivePayslipOnEmail === 'No' ? 'bg-black' : ''}`}>
                                                {data.receivePayslipOnEmail === 'No' && <span className="text-[8px] text-white">✓</span>}
                                            </div>
                                            <span className="text-[11px] font-medium">No</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">Email ID for Payslip:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.payslipEmailId}</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 4. STATUTORY DETAILS */}
                    <section className="mb-4">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">4. Statutory Details</h3>
                        <div className="space-y-3 px-1">
                            <div className="grid grid-cols-2 gap-x-12 gap-y-4">
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">1. PAN Number:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.panNumber}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">Aadhaar Card No.:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.aadhaarNumber}</span>
                                </div>

                                <div className="flex items-center gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">2. PF Applicable:</span>
                                    <div className="flex gap-4">
                                        <div className="flex items-center gap-1.5">
                                            <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center ${data.pfApplicable === 'Yes' ? 'bg-black' : ''}`}>
                                                {data.pfApplicable === 'Yes' && <span className="text-[8px] text-white">✓</span>}
                                            </div>
                                            <span className="text-[11px] font-medium">Yes</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center ${data.pfApplicable === 'No' ? 'bg-black' : ''}`}>
                                                {data.pfApplicable === 'No' && <span className="text-[8px] text-white">✓</span>}
                                            </div>
                                            <span className="text-[11px] font-medium">No</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">ESI Applicable:</span>
                                    <div className="flex gap-4">
                                        <div className="flex items-center gap-1.5">
                                            <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center ${data.esiApplicable === 'Yes' ? 'bg-black' : ''}`}>
                                                {data.esiApplicable === 'Yes' && <span className="text-[8px] text-white">✓</span>}
                                            </div>
                                            <span className="text-[11px] font-medium">Yes</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center ${data.esiApplicable === 'No' ? 'bg-black' : ''}`}>
                                                {data.esiApplicable === 'No' && <span className="text-[8px] text-white">✓</span>}
                                            </div>
                                            <span className="text-[11px] font-medium">No</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 5. DOCUMENT SUBMISSION */}
                    <section className="mb-2">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">5. Document Submission (Payroll Verification)</h3>
                        <p className="text-[10px] italic text-slate-700 mb-2 px-1">(Attach photocopies)</p>
                        <div className="space-y-2 px-1 flex gap-8">
                            {[
                                { key: 'cancelledCheque', label: 'Cancelled Cheque' },
                                { key: 'aadhaarCard', label: 'Aadhaar Card' },
                                { key: 'panCard', label: 'PAN Card' }
                            ].map(doc => (
                                <div key={doc.key} className="flex items-center gap-2">
                                    <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center ${data.docs?.[doc.key] ? 'bg-black' : ''}`}>
                                        {data.docs?.[doc.key] && <span className="text-[8px] text-white">✓</span>}
                                    </div>
                                    <span className="text-[11px] font-medium">{doc.label}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 6. EMPLOYEE DECLARATION */}
                    <section className="mb-4">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">6. Employee Declaration</h3>
                        <div className="px-1">
                            <p className="text-[10px] leading-relaxed italic text-slate-800 mb-4 text-justify">
                                I <span className="border-b border-black px-2 data-value font-semibold">{data.employeeName}</span> hereby declare that the above bank and payroll details provided by me are accurate and up to date.
                                I authorize <strong className="text-[#0d3c68]">Namo Gange Wellness Pvt. Ltd.</strong> to credit my monthly salary into the bank account mentioned above.
                            </p>
                            <p className="text-[10px] leading-relaxed italic text-slate-800 mb-4 text-justify">
                                I understand that if the information provided is incorrect, the Company shall not be responsible for failed or delayed salary transfers. I shall notify HR immediately in case of any change in my bank details.
                            </p>
                            <div className="grid grid-cols-2 gap-x-12 mt-4">
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">Employee Signature:</span>
                                    <span className="border-b border-black flex-1 px-2 min-h-[1.2rem]"></span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-16">Date:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">
                                        {data.employeeSignatureDate ? new Date(data.employeeSignatureDate).toLocaleDateString('en-GB') : ''}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 7. HR VERIFICATION SECTION */}
                    <section className="mb-4 print:break-inside-avoid " style={{ breakBefore: 'avoid', pageBreakBefore: 'avoid' }}>
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">7. HR Verification Section</h3>
                        <div className="space-y-3 px-1">
                            <div className="grid grid-cols-2 gap-x-12">
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">Verified By:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.verifiedBy}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">HR Signature:</span>
                                    <span className="border-b border-black flex-1 px-2 min-h-[1.2rem]"></span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-x-12 mt-4">
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">Verification Date:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">
                                        {data.verificationDate ? new Date(data.verificationDate).toLocaleDateString('en-GB') : ''}
                                    </span>
                                </div>
                            </div>

                            <div className="flex flex-col gap-2 mt-4 print:break-inside-avoid">
                                <span className="text-[11px] font-bold text-slate-900">Remarks (If Any):</span>
                                <div className="border-b border-black w-full min-h-[2rem] px-2 data-value text-[10px] italic">{data.hrRemarks}</div>
                            </div>
                        </div>
                    </section>

                </div>
            </div>

            {/* Print Styles */}
            <style>{`
    @media print {
        @page { size: A4; margin: 0; }
        
        section {
         margin-bottom: 8px !important;
        }

        

        * { 
            background: white !important;
            background-color: white !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
        }
        
        html, body { 
            background: white !important;
            margin: 0; 
            padding: 0; 
        }
        
        .no-print { display: none !important; }
        
        .data-value { 
            font-family: 'Calibri', 'Inter', 'Segoe UI', sans-serif; 
            font-weight: 600;
            background: transparent !important;
        }
        
        div, section, table, tbody, thead, td, th { 
            background: transparent !important;
        }
        
        .page-container {
            background: white !important;
        }
    }
`}</style>
        </div>
    );
}
