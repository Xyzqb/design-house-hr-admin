import { useLocation, useNavigate } from 'react-router-dom';
import { Printer, ArrowLeft } from 'lucide-react';

export default function TeamIntroPrint() {
    const navigate = useNavigate();
    const location = useLocation();

    // Passed via: navigate('/hiring/step-21/print', { state: { record: row } })
    const data = location.state?.record;

    const handlePrint = () => window.print();

    if (!data) {
        return (
            <div className="page-container bg-slate-50/50 min-h-screen">
                <div className="no-print border-b-2 border-[#0d3c68] pb-1 mb-2 pt-2">
                    <h1 className="text-xl font-bold text-[#0d3c68] uppercase tracking-tight">TEAM INTRODUCTION NOTE</h1>
                </div>
                <div className="p-10 text-center">
                    <p className="font-bold text-red-500 mb-4">No data found. Please go back and try again.</p>
                    <button onClick={() => navigate(-1)} className="flex items-center gap-2 mx-auto text-[#0d3c68] font-bold text-sm">
                        <ArrowLeft className="h-4 w-4" /> BACK TO LIST
                    </button>
                </div>
            </div>
        );
    }

    const name = data.candidateName || '____________________';
    const position = data.position || '____________________';
    const department = data.department || '____________________';
    const reportingTo = data.reportingTo || '____________________';
    const joiningDate = data.joiningDate
        ? new Date(data.joiningDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })
        : '____________________';
    const effectiveDate = data.effectiveDate
        ? new Date(data.effectiveDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })
        : '____________________';

    return (
        <div className="page-container bg-slate-50/50 min-h-screen print:bg-white print:py-0 print:px-0">

            {/* Screen Header */}
            <div className="no-print border-b-2 border-[#0d3c68] pb-1 mb-2 pt-2">
                <h1 className="text-xl font-bold text-[#0d3c68] uppercase tracking-tight">TEAM INTRODUCTION NOTE</h1>
            </div>

            {/* Controls */}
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
                    PRINT NOTE
                </button>
            </div>

            {/* Printable Sheet */}
            <div className="max-w-[900px] mx-auto bg-white shadow-lg print:shadow-none p-4 print:p-0 min-h-[1050px] print:border-[5mm] print:border-white print:border-solid text-black">
                <div className="print:p-[7mm] print:border-2 print:border-transparent">

                    {/* Company Header Image */}
                    <div className="w-full mb-5">
                        <img src="/header.jpg" alt="Company Header" className="w-full h-auto object-contain block" />
                    </div>

                    {/* ═══════════════════════════════════════════════ */}
                    {/* SECTION 1: FOR TEAM EMAIL ID'S                  */}
                    {/* ═══════════════════════════════════════════════ */}
                    <div className="px-[4mm]">

                        {/* Document Title */}
                        <div className="flex flex-col items-start mb-4 border-b-2 border-slate-900 pb-1 w-full">
                            <h1 className="text-[16px] font-bold text-[#ed7d31] tracking-wider uppercase">
                                TEAM INTRODUCTION NOTE
                            </h1>
                        </div>

                        {/* Section 1 header */}
                        <div className="mb-3">
                            <h2 className="text-[12px] font-bold text-slate-900 underline">For Team Email ID's</h2>
                        </div>

                        {/* Letter body - Section 1 */}
                        <div className="space-y-3 text-[11px] text-slate-900 leading-relaxed mb-4">
                            <p>Dear Team,</p>
                            <p>Namo Gange Namaskar!</p>

                            <p className="text-justify">
                                We are pleased to inform you that{' '}
                                <strong>Mr. <span className="border-b border-black px-1 data-value">{name}</span></strong>{' '}
                                has joined{' '}
                                <strong>Design House India Pvt. Ltd.</strong> as{' '}
                                <span className="border-b border-black px-1 data-value">{position}</span>,
                                effective{' '}
                                <span className="border-b border-black px-1 data-value">{joiningDate}</span>.
                            </p>

                            <p className="text-justify">
                                He will be working closely with the{' '}
                                <span className="border-b border-black px-1 data-value">{department}</span>
                                <strong> Department</strong> and will be responsible for{' '}
                                <span className="border-b border-black px-1 data-value">{position}</span>{' '}
                                <strong>Role</strong>. Mr.{' '}
                                <span className="border-b border-black px-1 data-value">{name}</span>{' '}
                                brings relevant experience and skills that will contribute positively to our ongoing and upcoming projects.
                            </p>

                            <p className="text-justify">
                                Please join us in extending a warm welcome and offering your full cooperation and support to help him settle smoothly into the organization.
                            </p>

                            <p className="text-justify">
                                We wish Mr.{' '}
                                <span className="border-b border-black px-1 data-value">{name}</span>{' '}
                                a successful and fulfilling journey with <strong>Design House India Pvt. Ltd.</strong>
                            </p>
                        </div>

                        {/* Closing - Section 1 */}
                        <div className="mb-2 text-[11px] text-slate-900">
                            <p>Warm regards,</p>
                            <p className="font-bold">HR Department</p>
                            <p>Design House India Pvt. Ltd.</p>
                        </div>

                        {/* Divider between sections */}
                        <div className="border-t border-slate-400 my-6"></div>

                        {/* ═══════════════════════════════════════════════ */}
                        {/* SECTION 2: FOR OFFICE WHATSAPP GROUPS           */}
                        {/* ═══════════════════════════════════════════════ */}

                        {/* Section 2 header */}
                        <div className="mb-3">
                            <h2 className="text-[12px] font-bold text-[#ed7d31]">For Office WhatsApp Groups</h2>
                        </div>

                        {/* Letter body - Section 2 */}
                        <div className="space-y-3 text-[11px] text-slate-900 leading-relaxed mb-4">
                            <p>Dear Team,</p>
                            <p>Namo Gange Namaskar!</p>

                            <p className="text-justify">
                                Please welcome{' '}
                                <strong>Mr. <span className="border-b border-black px-1 data-value">{name}</span></strong>,
                                who has joined us as{' '}
                                <span className="border-b border-black px-1 data-value">{position}</span>{' '}
                                from{' '}
                                <span className="border-b border-black px-1 data-value">{joiningDate}</span>.
                                We look forward to working together and wish <strong>him</strong> great success with us.
                            </p>
                        </div>

                        {/* Closing - Section 2 */}
                        <div className="text-[11px] text-slate-900">
                            <p>Warm regards,</p>
                            <p className="font-bold">HR Department</p>
                            <p>Design House India Pvt. Ltd.</p>
                        </div>

                    </div>
                    {/* end px-[4mm] */}

                </div>
            </div>

            {/* PRINT STYLES */}
            <style>{`
                @media print {
                    @page {
                        size: A4;
                        margin: 0;
                    }

                    * {
                        background: white !important;
                        background-color: white !important;
                        -webkit-print-color-adjust: exact !important;
                        print-color-adjust: exact !important;
                        box-sizing: border-box !important;
                    }

                    html, body, #root {
                        background: white !important;
                        background-color: white !important;
                        margin: 0 !important;
                        padding: 0 !important;
                        overflow: visible !important;
                    }

                    aside, nav, header,
                    [class*="sidebar"], [class*="topbar"] {
                        display: none !important;
                    }

                    .no-print { display: none !important; }

                    .page-container {
                        background: white !important;
                        padding: 0 !important;
                        margin: 0 !important;
                    }

                    div, p, span, section {
                        background: transparent !important;
                        background-color: transparent !important;
                    }

                    .data-value {
                        font-family: 'Calibri', 'Inter', 'Segoe UI', Arial, sans-serif !important;
                        font-weight: 600 !important;
                        color: #000 !important;
                    }

                    * { scrollbar-width: none !important; }
                    *::-webkit-scrollbar { display: none !important; }
                }

                .data-value {
                    display: inline-block;
                    vertical-align: bottom;
                }
            `}</style>
        </div>
    );
}