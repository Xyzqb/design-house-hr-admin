import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Printer, ArrowLeft, Loader2 } from 'lucide-react';
import { selectionApi } from '@/lib/api';
import { showErrorAlert } from '@/utils/alerts';

export default function SelectionApprovalPrint() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) fetchDetail(id);
    }, [id]);

    const fetchDetail = async (recId: string) => {
        try {
            const res = await selectionApi.getById(recId);
            setData(res);
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to load selection approval details');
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
                <p className="text-slate-500 font-medium">Loading selection approval note...</p>
            </div>
        );
    }

    if (!data) return <div className="p-10 text-center font-bold text-red-500">Data not found</div>;

    // Helper to render lines for justification
    const renderJustificationLines = (text: string) => {
        const lines = 4; // Minimum lines
        const textLines = text ? Math.ceil(text.length / 100) : 0;
        const totalLines = Math.max(lines, textLines);

        return (
            <div className="relative mt-2 min-h-[100px]">
                <div className="absolute inset-0 pointer-events-none">
                    {[...Array(totalLines)].map((_, i) => (
                        <div key={i} className="h-8 border-b border-slate-900 w-full"></div>
                    ))}
                </div>
                <div className="relative z-10 text-[11px] leading-8 px-1 italic data-value whitespace-pre-wrap">
                    {text}
                </div>
            </div>
        );
    };

    return (
        <div className="page-container bg-slate-50/50 min-h-screen print:bg-white print:py-0 print:px-0">
            {/* Screen Header - Hidden on print */}
            <div className="no-print border-b-2 border-[#0d3c68] pb-1 mb-2 pt-2">
                <h1 className="text-xl font-bold text-[#0d3c68] uppercase tracking-tight font-poppins">SELECTION APPROVAL NOTE</h1>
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
                    PRINT SELECTION NOTE
                </button>
            </div>

            {/* Printable Sheet */}
            <div className="max-w-[900px] mx-auto bg-white shadow-lg print:shadow-none p-4 print:p-0 min-h-[1050px]">
                <div className="print:p-[5mm]">
                    {/* Header Image */}
                    <div className="mb-4">
                        <img src="/header.jpg" alt="Company Header" className="w-full h-auto object-contain" />
                    </div>

                    {/* Title */}
                    <div className="border-b-2 border-slate-900 pb-1 mb-6 flex justify-between items-end">
                        <h1 className="text-[14px] font-bold text-[#0d3c68] tracking-wider uppercase">SELECTION APPROVAL NOTE</h1>
                        <span className="text-[10px] font-bold text-slate-600">(Filled by Recruitment Division)</span>
                    </div>

                    {/* 1. Candidate Details */}
                    <section className="mb-6">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">1. Candidate Details</h3>
                        <div className="grid grid-cols-2 gap-y-3 gap-x-12 px-1">
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap w-40">Name of Candidate:</span>
                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.candidateName}</span>
                            </div>
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap w-40">Department:</span>
                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.department}</span>
                            </div>
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap w-40">Position Selected For:</span>
                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.positionSelectedFor}</span>
                            </div>
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap w-40">Work Location:</span>
                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.workLocation}</span>
                            </div>
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap w-40">Date of Joining:</span>
                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{new Date(data.dateOfJoining).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap w-40">Reporting To:</span>
                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.reportingTo}</span>
                            </div>
                        </div>
                    </section>

                    {/* 2. Recruitment Summary */}
                    <section className="mb-6">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">2. Recruitment Summary</h3>
                        <div className="space-y-4 px-1">
                            <div className="flex flex-col gap-2">
                                <span className="text-[11px] font-bold text-slate-900">Source of Hiring:</span>
                                <div className="flex flex-wrap gap-x-6 gap-y-2 px-2">
                                    {['Internal Referral', 'Job Portal', 'Walk-in', 'Consultant', 'Social Media', 'Others'].map(source => (
                                        <div key={source} className="flex items-center gap-1.5">
                                            <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center ${data.sourceOfHiring === source ? 'bg-black' : ''}`}>
                                                {data.sourceOfHiring === source && <span className="text-[8px] text-white">✓</span>}
                                            </div>
                                            <span className="text-[11px] font-medium">{source}{source === 'Others' && data.sourceOthers ? `: ${data.sourceOthers}` : ''}</span>
                                        </div>
                                    ))}
                                    {data.sourceOfHiring === 'Others' && !data.sourceOthers && (
                                        <div className="border-b border-black w-40 min-h-[1.2rem]"></div>
                                    )}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-12">
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">Date of Interview:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{new Date(data.dateOfInterview).toLocaleDateString()}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">Interviewed By:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.interviewedBy}</span>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="text-[11px] font-bold text-slate-900 italic">(Attach interview evaluation sheet if applicable)</div>
                                <div className="flex gap-8 items-center px-2">
                                    {['Selected', 'Hold', 'Rejected'].map(status => (
                                        <div key={status} className="flex items-center gap-1.5">
                                            <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center ${data.evaluationSummary === status ? 'bg-black' : ''}`}>
                                                {data.evaluationSummary === status && <span className="text-[8px] text-white">✓</span>}
                                            </div>
                                            <span className="text-[11px] font-medium">{status}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 3. CTC Recommendation */}
                    <section className="mb-6">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">3. CTC Recommendation</h3>
                        <div className="grid grid-cols-2 gap-y-4 gap-x-12 px-1">
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap w-40">Proposed Monthly CTC:</span>
                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.proposedMonthlyCTC}</span>
                            </div>
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap w-40">Proposed Annual CTC:</span>
                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.proposedAnnualCTC}</span>
                            </div>
                            <div className="flex flex-col gap-2 text-[11px] font-bold text-slate-900 col-span-2">
                                <span>Salary Structure:</span>
                                <div className="flex gap-10 items-center px-4">
                                    {[
                                        { val: 'As per company slab', label: 'As per company slab' },
                                        { val: 'Exception Approved', label: 'Exception Approved (attach justification)' }
                                    ].map(opt => (
                                        <div key={opt.val} className="flex items-center gap-2">
                                            <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center ${data.salaryStructure === opt.val ? 'bg-black' : ''}`}>
                                                {data.salaryStructure === opt.val && <span className="text-[8px] text-white">✓</span>}
                                            </div>
                                            <span className="text-[11px] font-medium">{opt.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="flex flex-col gap-2 text-[11px] font-bold text-slate-900 col-span-2">
                                <span>Budget Availability:</span>
                                <div className="flex gap-10 items-center px-4">
                                    {[
                                        { val: 'Within Budget', label: 'Within Budget' },
                                        { val: 'Budget Exceeded', label: 'Budget Exceeded – Approval Required' }
                                    ].map(opt => (
                                        <div key={opt.val} className="flex items-center gap-2">
                                            <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center ${data.budgetAvailability === opt.val ? 'bg-black' : ''}`}>
                                                {data.budgetAvailability === opt.val && <span className="text-[8px] text-white">✓</span>}
                                            </div>
                                            <span className="text-[11px] font-medium">{opt.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 4. Justification */}
                    <section className="mb-6">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-1 uppercase tracking-wide">4. Justification for Selection</h3>
                        <div className="px-1">
                            {renderJustificationLines(data.justification)}
                        </div>
                    </section>

                    {/* 5. Approvals Required */}
                    <section className="mb-8 pt-4 border-t border-slate-300">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-6 uppercase tracking-wide">5. Approvals Required</h3>
                        <div className="space-y-6 px-1">
                            {/* HR Manager */}
                            <div className="grid grid-cols-12 gap-x-6 items-end">
                                <div className="col-span-4 flex items-end gap-2">
                                    <span className="text-[11px] font-bold text-slate-900 whitespace-nowrap">HR Manager:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.hrManagerName}</span>
                                </div>
                                <div className="col-span-4 flex items-end gap-2">
                                    <span className="text-[11px] font-bold text-slate-900 whitespace-nowrap">Signature:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]"></span>
                                </div>
                                <div className="col-span-4 flex items-end gap-2">
                                    <span className="text-[11px] font-bold text-slate-900 whitespace-nowrap">Date:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem] uppercase tracking-tighter">
                                        {data.hrManagerSignatureDate ? new Date(data.hrManagerSignatureDate).toLocaleDateString() : ''}
                                    </span>
                                </div>
                            </div>
                            {/* Dept Head */}
                            <div className="grid grid-cols-12 gap-x-6 items-end">
                                <div className="col-span-4 flex items-end gap-2">
                                    <span className="text-[11px] font-bold text-slate-900 whitespace-nowrap">Department Head:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.deptHeadName}</span>
                                </div>
                                <div className="col-span-4 flex items-end gap-2">
                                    <span className="text-[11px] font-bold text-slate-900 whitespace-nowrap">Signature:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]"></span>
                                </div>
                                <div className="col-span-4 flex items-end gap-2">
                                    <span className="text-[11px] font-bold text-slate-900 whitespace-nowrap">Date:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem] uppercase tracking-tighter">
                                        {data.deptHeadSignatureDate ? new Date(data.deptHeadSignatureDate).toLocaleDateString() : ''}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 6. Final Status */}
                    <section className="mb-6 pt-4 border-t border-slate-300">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-4 uppercase tracking-wide">6. Final Status</h3>
                        <div className="px-1 space-y-6">
                            <div className="flex gap-x-12 items-center">
                                <span className="text-[11px] font-bold text-slate-900">Management:</span>
                                <div className="flex gap-x-10">
                                    {[
                                        { value: 'Approved for Offer Letter', label: 'Approved for Offer Letter' },
                                        { value: 'Not Approved', label: 'Not Approved' },
                                        { value: 'On Hold', label: 'On Hold' }
                                    ].map(opt => (
                                        <div key={opt.value} className="flex items-center gap-1.5">
                                            <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center ${data.managementDecision === opt.value ? 'bg-black' : ''}`}>
                                                {data.managementDecision === opt.value && <span className="text-[8px] text-white">✓</span>}
                                            </div>
                                            <span className="text-[11px] font-medium">{opt.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="grid grid-cols-12 gap-x-6 items-end pt-2">
                                <div className="col-span-4 flex items-end gap-2">
                                    <span className="text-[11px] font-bold text-slate-900 whitespace-nowrap">Name:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.managementName}</span>
                                </div>
                                <div className="col-span-4 flex items-end gap-2">
                                    <span className="text-[11px] font-bold text-slate-900 whitespace-nowrap">Signature:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]"></span>
                                </div>
                                <div className="col-span-4 flex items-end gap-2">
                                    <span className="text-[11px] font-bold text-slate-900 whitespace-nowrap">Date:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem] uppercase tracking-tighter">
                                        {data.managementSignatureDate ? new Date(data.managementSignatureDate).toLocaleDateString() : ''}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </section>

                </div>
            </div>

            {/* Print Styles */}
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,400;0,600;0,700;1,400&display=swap');
        
        @media print {
          @page {
            size: A4;
            margin: 0 !important;
          }
          * { 
            box-sizing: border-box !important; 
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          html, body, #root, .page-container, main, .min-h-screen {
            background: white !important;
            background-color: white !important;
            overflow: visible !important;
            height: auto !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          .no-print { display: none !important; }
          .max-w-[900px] { 
            width: 100% !important; 
            max-width: 100% !important; 
            margin: 0 !important;
            padding: 0 !important;
            box-shadow: none !important;
            background: white !important;
            overflow: visible !important;
            display: block !important;
          }
          .data-value {
            font-family: 'Calibri', 'Inter', 'Segoe UI', Arial, sans-serif !important;
            font-weight: 500 !important;
            padding-bottom: 4px !important;
            display: inline-flex !important;
            align-items: flex-end !important;
            line-height: 1 !important;
            margin-bottom: 0 !important;
          }
          section { 
            page-break-inside: avoid; 
          }
          .border-b { 
            border-bottom-color: #000 !important; 
            border-bottom-width: 0.8pt !important; 
            border-bottom-style: solid !important;
          }
        }
      `}</style>
        </div>
    );
}
