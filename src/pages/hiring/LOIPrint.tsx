import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { loiApi } from '@/lib/api';
import { showErrorAlert } from '@/utils/alerts';
import { Printer, ArrowLeft, Loader2 } from 'lucide-react';

export function LOIPrint() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) fetchRecord();
    }, [id]);

    const fetchRecord = async () => {
        try {
            setLoading(true);
            const record = await loiApi.getById(id!);
            setData(record);
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to fetch LOI details');
            navigate('/hiring/step-5');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen gap-4">
                <Loader2 className="h-8 w-8 animate-spin text-[#0d3c68]" />
                <p className="text-slate-500 font-medium">Loading LOI Preview...</p>
            </div>
        );
    }

    if (!data) return <div className="p-10 text-center text-red-500 font-bold">Data not found</div>;

    const formattedDate = data.joiningDate ? new Date(data.joiningDate).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }) : '___________________';

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="page-container bg-slate-50/50 min-h-screen print:bg-white print:py-0 print:px-0">
            {/* Screen Header - Hidden on print */}
            <div className="no-print border-b-2 border-[#0d3c68] pb-1 mb-2 pt-2">
                <h1 className="text-xl font-bold text-[#0d3c68] uppercase tracking-tight font-poppins">LETTER OF INTENT (LOI)</h1>
            </div>

            {/* Controls - Hidden on print */}
            <div className="flex items-center justify-between no-print mb-4">
                <button
                    onClick={() => navigate('/hiring/step-5')}
                    className="flex items-center gap-2 text-slate-600 hover:text-[#0d3c68] font-bold text-[10px] transition-colors"
                >
                    <ArrowLeft className="h-4 w-4" />
                    BACK TO LIST
                </button>
                <div className="flex gap-4">
                    <button
                        onClick={handlePrint}
                        className="flex items-center gap-2 bg-[#0d3c68] text-white px-5 py-1.5 rounded-[2px] shadow-sm hover:bg-[#0a2e50] font-bold text-[10px] transition-all"
                    >
                        <Printer className="h-4 w-4" />
                        PRINT LOI
                    </button>
                </div>
            </div>

            {/* Printable Sheet */}
            <div className="max-w-[900px] mx-auto bg-white shadow-lg print:shadow-none p-4 print:p-0 min-h-[1050px] print:border-[5mm] print:border-white print:border-solid">
                <div className="print:p-[7mm] print:border-2 print:border-transparent">

                    {/* Header Image - Matching Interview Evaluation */}
                    <div className="mb-2">
                        <img src="/header.jpg" alt="Company Header" className="w-full h-auto object-contain" />
                    </div>

                    {/* Title */}
                    <div className="border-b-2 border-slate-900 pb-1 mb-6 flex justify-between items-end">
                        <h2 className="text-xl font-bold text-[#ed7d31] tracking-wider uppercase">LETTER OF INTENT (LOI)</h2>
                        <span className="text-[10px] font-bold text-slate-600">(Recruitment Division)</span>
                    </div>

                    {/* Content Section */}
                    <div className="space-y-3 text-[13px] leading-relaxed text-justify px-2">
                        <p className="font-bold flex items-end gap-2 text-slate-900">
                            Dear <span className="border-b border-black px-4 data-value min-w-[200px] text-center">{data.candidateName}</span>,
                        </p>

                        <div className="space-y-2">
                            <p className="text-slate-900 font-medium">
                                With reference to your application for employment and the subsequent interview process, we are pleased to inform you that you have been selected for the position of <span className="border-b border-black px-4 data-value min-w-[180px] text-center">{data.position}</span> at <span className="font-bold">Design House India Pvt. Ltd.</span>
                            </p>

                            <p className="text-slate-900 font-medium">
                                This Letter of Intent confirms our mutual understanding regarding your proposed employment. The detailed <span className="font-bold">Appointment Letter</span>, containing your compensation structure and complete terms and conditions, will be issued upon joining or after completion of internal formalities.
                            </p>
                        </div>

                        {/* Joining Details Section - NO BACKGROUND / NO SIDEBAR */}
                        <div className="py-2">
                            <p className="font-bold mb-3 text-black uppercase text-[12px] tracking-wide">You are requested to join as per the details below:</p>

                            <div className="space-y-3">
                                <div className="flex justify-between items-center max-w-[700px]">
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold text-slate-700 uppercase text-[11px]">Joining Date:</span>
                                        <span className="border-b border-black px-2 data-value min-w-[150px] font-bold text-black">{formattedDate}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold text-slate-700 uppercase text-[11px]">Reporting Time:</span>
                                        <span className="border-b border-black px-2 data-value min-w-[100px] font-bold text-black">{data.reportingTime || '9:30 AM'}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="font-bold text-slate-700 uppercase text-[11px]">Reporting Location:</span>
                                    <span className="border-b border-black px-2 data-value flex-1 font-bold text-black">{data.reportingLocation || 'Head Office – Ghaziabad'}</span>
                                </div>
                            </div>
                        </div>

                        {/* Document List Section - Compressed */}
                        <div className="space-y-1.5 pt-1.5 border-t border-slate-100">
                            <h3 className="font-black text-[14px] text-slate-900 border-b border-slate-200 pb-0.5 uppercase tracking-tight">Documents Required at the Time of Joining</h3>
                            <p className="italic text-slate-600 text-[10px]">Please bring the following documents (originals for verification and self-attested copies for submission):</p>

                            <ol className="list-decimal pl-6 space-y-1 font-medium text-slate-800 text-[11px]">
                                <li>Four (4) latest passport-size <span className="text-black font-bold">color</span> photographs</li>
                                <li>Self-attested copies & originals of:
                                    <ul className="list-[circle] pl-6 mt-0.5 space-y-0.5 text-slate-700 text-[10px]">
                                        <li>10th/12th, Graduation, Post-Graduation certificates</li>
                                        <li>Any technical/professional qualification certificates</li>
                                    </ul>
                                </li>
                                <li>Self-attested copies & originals of previous employment documents:
                                    <ul className="list-[circle] pl-6 mt-0.5 space-y-0.5 text-slate-700 text-[10px]">
                                        <li>Experience letters & Relieving letter from last organization</li>
                                    </ul>
                                </li>
                                <li>Self-attested copies of last 3 months’ salary slips and last 3 months’ bank statement</li>
                                <li>Self-attested copies & originals of PAN Card and Aadhaar Card</li>
                                <li>Bank passbook copies or cancelled cheque (for salary account details)</li>
                                <li>Laptop (to be brought daily as discussed)</li>
                                <li>Aadhaar Card details of your parents or Spouse</li>
                            </ol>
                        </div>

                        {/* Footer Content */}
                        <div className="pt-1.5 space-y-3">
                            <p className="text-[12px] font-medium text-slate-900 border-t border-slate-100 pt-1.5">
                                <span className="font-black text-black uppercase tracking-tighter">Conditions:</span> This offer is subject to successful verification of your documents and references, clearance of background checks, and confirmation that you are medically fit.
                            </p>

                            <p className="text-[12px] font-medium text-slate-900 border-t border-slate-100 pt-1.5">
                                <span className="font-black text-black uppercase tracking-tighter">Acceptance:</span> Instead of signing, kindly <span className="font-bold text-black">send an email confirmation</span> acknowledging your acceptance of this Letter of Intent.
                            </p>

                            <div className="pt-1.5 border-t border-slate-100">
                                <p className="font-medium text-slate-900 text-[12.5px] leading-snug">
                                    We look forward to welcoming you onboard and building a long, productive, and mutually beneficial association.
                                </p>
                            </div>

                            <div className="pt-4">
                                <p className="font-bold text-slate-800 mb-6">Thanks & Regards,</p>
                                <div className="flex items-end gap-2">
                                    <div className="w-48 border-b-2 border-black"></div>
                                    <span className="font-black text-[12px] text-slate-900 uppercase tracking-tighter">(HR TEAM)</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Print Styles Matching Interview Evaluation */}
            <style>{`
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

                    .print\\:p-[7mm] {
                        padding: 5mm !important;
                    }

                    /* Ensure single page */
                    .space-y-4 { margin-bottom: 0 !important; }
                    .pt-6 { padding-top: 10px !important; }

                    /* Lighter text for print to avoid excessive bold look */
                    .font-black { font-weight: 700 !important; }
                    .font-bold { font-weight: 600 !important; }

                    /* Professional font and alignment for filled data */
                    .data-value {
                        font-family: 'Calibri', 'Inter', 'Segoe UI', Arial, sans-serif !important;
                        font-weight: 500 !important;
                        padding-bottom: 4px !important;
                        display: inline-flex !important;
                        align-items: flex-end !important;
                        line-height: 1 !important;
                        margin-bottom: 0 !important;
                    }
                    
                    .border-t { border-top-color: #eee !important; }
                    .border-b { border-bottom-color: #000 !important; }
                }
            `}</style>
        </div>
    );
}
