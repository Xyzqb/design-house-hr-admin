import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { smEngagementApi } from '@/lib/api';
import { showErrorAlert } from '@/utils/alerts';
import { Printer, ArrowLeft, Loader2 } from 'lucide-react';

const SOCIAL_PLATFORMS = ['FB', 'IG', 'LinkedIn', 'X', 'YT'];

export default function SMEngagementPrint() {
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
            const record = await smEngagementApi.getById(id!);
            setData(record);
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to fetch record data');
            navigate('/hiring/step-19');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen gap-4">
                <Loader2 className="h-8 w-8 animate-spin text-[#0d3c68]" />
                <p className="text-slate-500 font-medium tracking-tight">Loading Preview...</p>
            </div>
        );
    }

    if (!data) return <div className="p-10 text-center text-red-500 font-bold">Data not found</div>;

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="page-container bg-slate-50/50 min-h-screen print:bg-white print:py-0 print:px-0">
            {/* Screen Header - Hidden on print */}
            <div className="no-print border-b-2 border-[#0d3c68] pb-1 mb-2 pt-2">
                <h1 className="text-xl font-bold text-[#0d3c68] uppercase tracking-tight">SM-ENGAGEMENT PREVIEW</h1>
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

            {/* PRINT VIEW */}
            <div className="max-w-[900px] mx-auto bg-white shadow-lg print:shadow-none p-4 print:p-0 min-h-[1050px] print:border-[5mm] print:border-white print:border-solid text-black">
                <div className="print:p-[7mm] print:border-2 print:border-transparent">
                    {/* Header Image */}
                    <div className="w-full">
                        <img src="/header.jpg" alt="Company Header" className="w-full h-auto object-contain block" />
                    </div>

                    <div className="px-[12mm] py-2">
                        {/* Main Title */}
                        <div className="flex flex-col items-center mb-4 border-b-2 border-slate-900 pb-1 w-full">
                            <h1 className="text-xl font-bold text-[#ed7d31] tracking-wider uppercase text-center">
                                SM-ENGAGEMENT CONFIRMATION FORM
                            </h1>
                            <span className="text-[10px] font-bold text-slate-600 uppercase tracking-tight mt-0.5 italic">
                                Employee Follow / Engagement / Review Responsibility
                            </span>
                        </div>

                        <div className="space-y-6">
                            {/* 1. Employee Info */}
                            <section>
                                <h2 className="text-[13px] font-black text-slate-900 mb-3 uppercase tracking-wide border-b border-black pb-0.5">1. Employee Information</h2>
                                <div className="grid grid-cols-2 gap-x-12 gap-y-3 px-1 ml-4 mt-2">
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap w-32 font-bold">Employee Name:</span>
                                        <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem] uppercase">{data.employeeName}</span>
                                    </div>
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap w-32 font-bold">Unique ID (if issued):</span>
                                        <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.uniqueId}</span>
                                    </div>
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap w-32 font-bold">Department:</span>
                                        <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem] uppercase">{data.department}</span>
                                    </div>
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap w-32 font-bold">Designation:</span>
                                        <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem] uppercase">{data.designation}</span>
                                    </div>
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap w-32 font-bold">Joining Date:</span>
                                        <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.joiningDate ? new Date(data.joiningDate).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }) : ''}</span>
                                    </div>
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap w-32 font-bold">Official Mobile No:</span>
                                        <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.officialMobileNo}</span>
                                    </div>
                                </div>
                            </section>

                            {/* 2. Follow/Subscribe Verification */}
                            <section>
                                <h2 className="text-[13px] font-black text-slate-900 mb-2 uppercase tracking-wide border-b border-black pb-0.5">
                                    1. Follow/Subscribe Verification <span className="text-[10px] normal-case italic font-medium tracking-normal text-slate-600">(Tick ✓ by Employee and HR)</span>
                                </h2>
                                <table className="w-full border-collapse border border-black text-[9pt]">
                                    <thead>
                                        <tr className="bg-slate-50">
                                            <th className="border border-black px-2 py-1 w-12 text-center uppercase font-bold">S.No.</th>
                                            <th className="border border-black px-2 py-1 text-left uppercase font-bold">Brand / Page</th>
                                            {SOCIAL_PLATFORMS.map(p => (
                                                <th key={p} className="border border-black px-1 py-1 w-12 text-center uppercase font-bold">{p}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {data.follows?.map((row: any, i: number) => (
                                            <tr key={i} className="h-6 leading-tight">
                                                <td className="border border-black p-1 text-center font-medium">{i + 1}.</td>
                                                <td className="border border-black p-1 font-bold text-slate-800">{row.brandName}</td>
                                                {SOCIAL_PLATFORMS.map(p => (
                                                    <td key={p} className="border border-black p-1 text-center">
                                                        {row[p.toLowerCase()] ? <div className="font-bold text-[12pt] leading-none">✓</div> : <div className="w-3.5 h-3.5 border border-black mx-auto"></div>}
                                                    </td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </section>

                            {/* 3. Commitment Section */}
                            <section className="mt-4 pt-2">
                                <h3 className="text-[13px] font-black text-slate-900 mb-1.5 uppercase tracking-wide border-b border-black pb-0.5">2. Employee Social Media Engagement Commitment</h3>
                                <p className="italic text-[11px] mb-2 font-bold text-slate-800">I hereby confirm and agree that:</p>
                                <ul className="list-disc ml-5 text-[11px] space-y-1 text-slate-800 font-medium text-justify leading-relaxed">
                                    <li>I will regularly <strong>Like, Comment, and Share all important posts</strong> published on the official social media pages of the Company and its associated brands.</li>
                                    <li>I will not post any negative or inappropriate comments about the Company on any platform.</li>
                                    <li>I will arrange at least <strong>10 nos genuine Google Review</strong> for each brand/page listed above, ensuring all reviews follow ethical and positive communication guidelines.</li>
                                    <li>I understand that social media engagement is part of my professional responsibility and supports the Company’s branding efforts.</li>
                                    <li>Any misuse of social media, including posting harmful content, may result in disciplinary action.</li>
                                </ul>

                                <div className="mt-8 pt-4 border-t border-black">
                                    <h3 className="text-[13px] font-black text-slate-900 border-b border-black/20 pb-0.5 mb-2 uppercase tracking-wide">3. Employee Declaration</h3>
                                    <p className="text-[11px] italic mb-6 font-medium text-slate-800">I confirm that all the above information is accurate and that I have fulfilled the required actions.</p>

                                    <div className="flex justify-between items-end mb-6">
                                        <div className="flex flex-col gap-6 items-start">
                                            <div className="flex items-end gap-2">
                                                <span className="font-bold text-[10pt] mb-1">Employee Name & Signature:</span>
                                                <div className="w-64 border-b border-black font-bold uppercase pb-1 text-[9.5pt] px-2">{data.employeeName}</div>
                                            </div>
                                        </div>
                                        <div className="flex items-end gap-2">
                                            <span className="font-bold text-[10pt] mb-1">Date:</span>
                                            <div className="w-32 border-b border-black text-center pb-1 font-bold">{data.signatureDate ? new Date(data.signatureDate).toLocaleDateString('en-GB') : ''}</div>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <section className="mt-6 pt-4 border-t-2 border-slate-900">
                                <h3 className="text-[13px] font-black text-slate-900 mb-2 uppercase tracking-wide">4. HR Verification</h3>
                                <p className="text-[11px] italic mb-10 font-medium text-slate-800">I verify that the employee has completed the required follow/engagement actions.</p>
                                <div className="grid grid-cols-2 gap-12">
                                    <div className="flex items-end gap-2">
                                        <span className="font-bold text-[10pt] mb-1">HR Name & Signature:</span>
                                        <div className="w-64 border-b border-black min-h-[1.5rem] font-bold uppercase pb-1 px-2">{data.hrName}</div>
                                    </div>
                                    <div className="flex items-end gap-2">
                                        <span className="font-bold text-[10pt] mb-1">Date:</span>
                                        <div className="w-32 border-b border-black text-center pb-1 font-bold">{data.hrVerificationDate ? new Date(data.hrVerificationDate).toLocaleDateString('en-GB') : ''}</div>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </div>
                </div>

                {/* Print Styles */}
                <style>{`
                @media print {
                    @page {
                        size: A4;
                        margin: 5mm !important;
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
                        margin: 0 auto !important;
                        padding: 0 !important;
                        box-shadow: none !important;
                        background: white !important;
                        overflow: visible !important;
                        display: block !important;
                    }
                    .max-w-[900px] > * {
                        margin-left: 0 !important;
                        margin-right: 0 !important;
                    }
                    
                    /* Professional font and alignment for filled data */
                    .data-value {
                        font-family: 'Calibri', 'Inter', 'Segoe UI', Arial, sans-serif !important;
                        font-weight: 500 !important;
                        padding-bottom: 4px !important;
                        display: inline-flex !important;
                        align-items: flex-end !important;
                        line-height: 1 !important;
                        margin-bottom: 0 !important;
                        color: black !important;
                    }
                    
                    /* Hide scrollbars during print */
                    * { -ms-overflow-style: none !important; scrollbar-width: none !important; }
                    *::-webkit-scrollbar { display: none !important; }
                    body, .page-container, #root { overflow: visible !important; }

                    .border-t { border-top-color: #000 !important; }
                    .border-b { border-bottom-color: #000 !important; }
                    table { border-color: #000 !important; }
                    th, td { border-color: #000 !important; }
                    section { page-break-inside: avoid; }
                }

                .data-value {
                    display: inline-block;
                    vertical-align: bottom;
                }
            `}</style>
            </div>
        </div>
    );
}
